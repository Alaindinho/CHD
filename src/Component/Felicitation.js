import { UserRound } from 'lucide-react';
import '../../src/Style/Felicitation.css';
import checkPhone from "../Assetes/phonecheck.png";
import { useNavigate } from 'react-router-dom';


export default function Felicitation() {
    const navigate = useNavigate();
    
    const handlenavigatePageAccount = () => {
        // Redirige vers la page de traitement
        navigate("/ProfilAccountInfo");
    }

    return (
        <div className="bodyFelicitation">
            <div className="containerFelicitation">
                <img class="illustration" src={checkPhone} alt="Illustration mobile" />
                <h1 class="title">Félicitations !</h1>
                <p class="text">
                    Vous avez crée votre boutique avec succes !<br />
                    Commencez à gagner des récompenses dès aujourd'hui en recommendant les produits à vos amis et votre famille.<br /><br />
                    Cliquez sur le bouton ci-dessous pour afficher votre tableau de bord et obtenir votre numéro de boutique.
                </p>

                <a className="btn-PROFIL" onClick={handlenavigatePageAccount}>
                    <span><UserRound /></span> <span className="spanIcon" >VOTRE PROFIL</span>
                </a>


            </div>
        </div>

    );
}
