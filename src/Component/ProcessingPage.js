// ProcessingPage.js
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Orders } from "./Command";
import { Transaction } from "./InsertTransaction";
import { Position } from "./InsertPosition";
import { Commission } from "./Commission";
import generateNumericUUID from "./GenerateNumericUUID";
import { WriteLogs } from "./WriteLogsProcess";
import '../../src/Style/ProcessingPage.css';
import { useNavigate } from 'react-router-dom';
import { BonusPositionnement } from './BonusPositionnement';
import { SendNotification } from './SendNotification';

export default function ProcessingPage() {
    const InsertCommand = Orders();
    const WriteLogsProcess = WriteLogs();
    const InsertTransaction = Transaction();
    const DistributeCommissionsOnNewPlacement = Commission();
    const InsertPosition = Position();
    const Bonus = BonusPositionnement();
    const [loading, setloading] = useState(false);
    const [processingSuccess, setProcessingSuccess] = useState(false);
    const [hasError, setHasError] = useState(false);
    const navigate = useNavigate();
    const SendNotificationCustomerInfo = SendNotification();


    useEffect(() => {

        const reciverName = localStorage.getItem("reciverName");
        const reciverPhone = localStorage.getItem("reciverPhone");
        const reciverAdress = localStorage.getItem("reciverAdress");
        const FatherSponsorID = localStorage.getItem("FatherSponsorID");
        const Position = localStorage.getItem("Position");
        const CustomerID = localStorage.getItem("CustomerID1");
        const PaiementID = localStorage.getItem("PaiementID");
        const Status = localStorage.getItem("TransactionStatus");
        const Direction = 0; //IN achat
        const amount = localStorage.getItem("Amount");; //IN achat
        const cardProduct = JSON.parse(localStorage.getItem("CardProduct"));
        const SuccessCount = 0;
        const FailedCount = 0;

        InsertTransaction(CustomerID, amount, PaiementID, Direction, Status, setloading).then((data) => {

            if (data.Status === 0) {
                const Step = 'INSERT-TRANSACTION';
                const Status = 'SUCCES';
                const Message = data.Message;


                console.log("Transaction réussie :", data.Message);

                //---Ecrire dans les logs
                WriteLogsProcess(CustomerID, Step, Status, Message, SuccessCount, FailedCount);

                InsertCommand(CustomerID, amount, cardProduct, reciverAdress, reciverPhone, reciverName, setloading).then((data) => {

                    if (data.Status === 0) {
                        const Step = 'INSERT-ORDER';
                        const Status = 'SUCCES';
                        const Message = data.Message;


                        //---Ecrire dans les logs
                        WriteLogsProcess(CustomerID, Step, Status, Message, SuccessCount, FailedCount);

                        console.log("Commande réussie :", data.Message);
                        //-----------Generer CustomerSponsorID et le PIN---------------------------------------------------------
                        const CustomerSponsorID = generateNumericUUID(6);
                        const CustomerTemporalPIN = generateNumericUUID(4);

                        const Data = {
                            "CustomerID": CustomerID,
                            "CustomerSponsorID": CustomerSponsorID,
                            "CustomerTemporalPIN": CustomerTemporalPIN
                        };

                        console.log('data', Data);


                        //-----------Assigner un CustomerSponsorID au nouveau client-------------------------------------
                        axios.post('http://localhost:80/CecilehorizonDigitAPI/config/LinkCustomerSponsorID', Data, {
                            withCredentials: true
                        }).then(
                            function (Response) {
                                console.log('Response.data', Response.data);


                                if (Response.data.Status === 0) {
                                    const Step = 'LINK-CUSTOMER-SPONSORID';
                                    const Status = 'SUCCES';
                                    const Message = data.Message;


                                    //---Ecrire dans les logs
                                    WriteLogsProcess(CustomerID, Step, Status, Message, SuccessCount, FailedCount);

                                    //-----------Inserer la position------------------------------------------------------
                                    InsertPosition(FatherSponsorID, CustomerSponsorID, Position, setloading).then((data) => {

                                        if (data.Status === 0) {

                                            const Step = 'INSERT-POSITION';
                                            const Status = 'SUCCES';
                                            const Message = data.Message;


                                            //---Notifier le client pour lui envoyer ces info
                                            SendNotificationCustomerInfo(CustomerSponsorID, CustomerTemporalPIN);

                                            //---Ecrire dans les logs
                                            WriteLogsProcess(CustomerID, Step, Status, Message, SuccessCount, FailedCount);

                                            console.log("Positionnement réussie :", data.Message);

                                            DistributeCommissionsOnNewPlacement(CustomerSponsorID).then((data) => {

                                                if (data.Status === 0) { //Toutes les commissions ont été distribuées avec succès.

                                                    const Step = 'DISTRIBUTE-COMMISSIONS';
                                                    const Status = 'SUCCES';
                                                    const SuccessCount = data.SuccessCount;
                                                    const Message = data.Message;
                                                    const FailedCount = data.FailedCount;

                                                    //---Ecrire dans les logs
                                                    WriteLogsProcess(CustomerID, Step, Status, Message, SuccessCount, FailedCount);

                                                    if (localStorage.getItem("BeneficialSponsorIDBonus")) {
                                                        // La clé existe et a une valeur
                                                        console.log("Valeur0 :", localStorage.getItem("BeneficialSponsorIDBonus"));

                                                        const InitiatorSponsorID = localStorage.getItem("FatherSponsorID");
                                                        const ReciverSponsorID = localStorage.getItem("BeneficialSponsorIDBonus");

                                                        Bonus(InitiatorSponsorID, ReciverSponsorID).then((data) => {

                                                            if (data.Status === 0) { //Bonus de positionnement enregistré avec succès!!

                                                                const Step = 'BONUS';
                                                                const Status = 'SUCCES';
                                                                const Message = data.Message;

                                                                //---Ecrire dans les logs
                                                                WriteLogsProcess(CustomerID, Step, Status, Message, SuccessCount, FailedCount);

                                                            } else {
                                                                const Step = 'BONUS';
                                                                const Status = 'ECHEC';
                                                                const Message = data.Message;

                                                                //---Ecrire dans les logs
                                                                WriteLogsProcess(CustomerID, Step, Status, Message, SuccessCount, FailedCount);
                                                                setHasError(true);
                                                            }
                                                        });

                                                    } else {
                                                        // La clé n'existe pas ou est vide
                                                        console.log("BeneficialSponsorIDBonus n'existe pas");
                                                    }

                                                    setProcessingSuccess(true);

                                                } else if (data.Status === 1) { //Aucune commission à distribuer.
                                                    const Step = 'DISTRIBUTE-COMMISSIONS';
                                                    const Status = 'SUCCES';
                                                    const Message = data.Message;
                                                    const SuccessCount = data.SuccessCount;
                                                    const FailedCount = data.FailedCount;

                                                    //---Ecrire dans les logs
                                                    WriteLogsProcess(CustomerID, Step, Status, Message, SuccessCount, FailedCount);

                                                    if (localStorage.getItem("BeneficialSponsorIDBonus")) {
                                                        // La clé existe et a une valeur
                                                        console.log("Valeur :", localStorage.getItem("BeneficialSponsorIDBonus"));

                                                        const InitiatorSponsorID = localStorage.getItem("FatherSponsorID");
                                                        const ReciverSponsorID = localStorage.getItem("BeneficialSponsorIDBonus");

                                                        Bonus(InitiatorSponsorID, ReciverSponsorID).then((data) => {

                                                            if (data.Status === 0) { //Bonus de positionnement enregistré avec succès!!

                                                                const Step = 'BONUS';
                                                                const Status = 'SUCCES';
                                                                const Message = data.Message;

                                                                //---Ecrire dans les logs
                                                                WriteLogsProcess(CustomerID, Step, Status, Message, SuccessCount, FailedCount);

                                                            } else {
                                                                const Step = 'BONUS';
                                                                const Status = 'ECHEC';
                                                                const Message = data.Message;

                                                                //---Ecrire dans les logs
                                                                WriteLogsProcess(CustomerID, Step, Status, Message, SuccessCount, FailedCount);
                                                                setHasError(true);
                                                            }
                                                        });

                                                    } else {
                                                        // La clé n'existe pas ou est vide
                                                        console.log("BeneficialSponsorIDBonus n'existe pas");
                                                    }

                                                    setProcessingSuccess(true);
                                                } else {
                                                    const Step = 'DISTRIBUTE-COMMISSIONS';
                                                    const Status = 'ECHEC';
                                                    const Message = data.Message;
                                                    const SuccessCount = data.SuccessCount;
                                                    const FailedCount = data.FailedCount;

                                                    //---Ecrire dans les logs
                                                    WriteLogsProcess(CustomerID, Step, Status, Message, SuccessCount, FailedCount);
                                                    setHasError(true);
                                                }
                                            });

                                        } else {
                                            const Step = 'INSERT-POSITION';
                                            const Status = 'ECHEC';
                                            const Message = data.Message;


                                            //---Ecrire dans les logs
                                            WriteLogsProcess(CustomerID, Step, Status, Message, SuccessCount, FailedCount);
                                            setHasError(true);

                                            console.log("Échec du Positionnement :", data.Message);
                                        }
                                    });

                                } else {
                                    const Step = 'LINK-CUSTOMER-SPONSORID';
                                    const Status = 'ECHEC';
                                    const Message = data.Message;


                                    //---Ecrire dans les logs
                                    WriteLogsProcess(CustomerID, Step, Status, Message, SuccessCount, FailedCount);
                                    setHasError(true);

                                }
                            }
                        );
                    } else {
                        const Step = 'INSERT-ORDER';
                        const Status = 'ECHEC';
                        const Message = data.Message;


                        //---Ecrire dans les logs
                        WriteLogsProcess(CustomerID, Step, Status, Message, SuccessCount, FailedCount);
                        console.log("Échec de la Commande :", data.Message);
                        setHasError(true);
                    }
                });

            } else {
                console.log("Échec de la Transaction :", data.Message);

                const Step = 'INSERT-TRANSACTION';
                const Status = 'ECHEC';
                const Message = data.Message;


                //---Ecrire dans les logs
                WriteLogsProcess(CustomerID, Step, Status, Message, SuccessCount, FailedCount);
                setHasError(true);
            }
        });


    }, []);

    useEffect(() => {
        if (processingSuccess) {
            // tout s'est bien passé

            localStorage.removeItem("reciverName");
            localStorage.removeItem("reciverPhone");
            localStorage.removeItem("reciverAdress");
            localStorage.removeItem("FatherSponsorID");
            localStorage.removeItem("Position");
            localStorage.removeItem("CustomerID1");
            localStorage.removeItem("Direction");
            localStorage.removeItem("PaiementID");
            localStorage.removeItem("Amount");
            localStorage.removeItem("CardProduct");
            // etc. nettoie ce dont tu n'as plus besoin
            // Redirige vers la page de Congratulation
            navigate("/Felicitation");
        }

        if (hasError) {
            console.log('error');

        }
    }, [processingSuccess, hasError]);


    return (

        <div class="loader-container">
            <div class="spinner"></div>

            <div className='text-content'>
                <div class="loading-text">Traitement en cours...</div>
                {hasError && <p style={{ color: 'red' }}>Une erreur est survenue lors du traitement. Redirection en cours...</p>}
                {processingSuccess && <p style={{ color: 'green' }}>Traitement terminé avec succès ! Redirection...</p>}
                {!hasError && !processingSuccess && <p>Merci de patienter pendant que nous finalisons votre commande.</p>}
            </div>



        </div>
    );
}
