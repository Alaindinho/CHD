import { Trash2, UploadCloud } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDropzone } from "react-dropzone";
import "../../Style/BackOffice/ProductPublishForm.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import ApiResponseToast from "./ApiResponseToast";
import ButtonLoader from "./ButtonLoader";
import axios from "axios";
import { decryptData } from "../Decryptdata";

export default function ProductPublishForm({ closeModalPublishProduct, ProductToPublish, setrefreshProductList }) {
    const [Inputs, setInputs] = useState([]);
    const [Images, setImages] = useState([]); // State qui stocke les images
    const RefcloseModal = useRef(null);
    const [IsInputFocus, setIsInputFocus] = useState(0);
    const [loading, setloading] = useState(false);
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState(null);
    const [UploaderContainer, setUploaderContainer] = useState(false);

    const [selectedCategory, setSelectedCategory] = useState("");
    const [selectedSubCategory, setSelectedSubCategory] = useState("");
    const [Categories, setCategories] = useState([]);
    const [SubCategories, setSubCategories] = useState([]);



    useEffect(() => {
        if (ProductToPublish) {
            setSelectedCategory(ProductToPublish.CategorieID || "");
            setSelectedSubCategory(ProductToPublish.SubCategorieID || "");
            setInputs({
                ProductName: ProductToPublish.ProductName,
                CategorieID: ProductToPublish.CategorieID,
                SubCategorieID: ProductToPublish.SubCategorieID,
                Description: ProductToPublish.Description,
                Designation: ProductToPublish.Designation,
                Stock: ProductToPublish.Stock,
                SupplyPrice: ProductToPublish.SupplyPrice,
                VA: ProductToPublish.VA,
                Price: ProductToPublish.Price,
            });
        }
    }, [ProductToPublish]);

    useEffect(() => {
        if (ProductToPublish.ProductImages && ProductToPublish.ProductImages.length > 0) {
            const imagePaths = JSON.parse(ProductToPublish.ProductImages);

            const imagePreviews = imagePaths.map(path => {
                const cleanPath = path.replace("./", ""); // Enlève le ./ au début
                return {
                    preview: `http://localhost/CecilehorizonDigitAPI/config/${cleanPath}`
                };
            });

            setImages(imagePreviews);

        }
    }, [ProductToPublish.ProductImages]);


    const handleFocus = (i) => {
        setIsInputFocus(i);
    }

    const handleChange = (e) => {
        const value = e.target.value;
        const name = e.target.name;

        if (name === 'Categorie') {
            setSelectedCategory(value);
            setSelectedSubCategory('');

        } else if (name === 'SubCategorie') {
            setSelectedSubCategory(value);
            setSelectedCategory('');

        }

        setInputs(Prev => ({ ...Prev, [name]: value }));
        setIsInputFocus(true);

    }
    const handleSubmit = (e) => {
        e.preventDefault();
        if (Images.length > 0) {
            const formdata = new FormData();

            for (let key in Inputs) {
                formdata.append(key, Inputs[key]);
            }

            Images.forEach((file) => {
                formdata.append('images[]', file);
            });

            // console.table([...formdata.entries()]);
            //  console.log([...formdata.entries()]);


            setloading(true);
            setTimeout(() => {

                axios.post(`http://localhost:80/CecilehorizonDigitAPI/config/PublishProduct/${ProductToPublish.ProductID}`, formdata, {
                    withCredentials: true
                }).then(
                    function (Response) {

                        if (Response.data.Status === 3) {

                            setMessage(Response.data.Message);
                            setMessageType("success");
                            setrefreshProductList();
                            setTimeout(() => {
                                closeModalPublishProduct();
                            }, 3000);


                        } else if (Response.data.Status === 2) {
                            setMessage(Response.data.Message);
                            setMessageType("error");

                        } else {
                            setMessage('un probleme s\'est produit');
                            setMessageType("error");
                        }
                    }
                ).finally(() => {
                    setloading(false);
                })
            }, 3000);


        } else {
            setMessage('Télécharger au moins une image');
            setMessageType('error');
            setUploaderContainer(true);
        }


    }

    //-------SousCatégorie Datas--------------------------

    const GetSubCategorieProductform = () => {


        axios.get('http://localhost:80/CecilehorizonDigitAPI/config/getSubCategorieProductform', {
            withCredentials: true
        }).then(
            function (Response) {
                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);
                            setSubCategories(token);

                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else {
                    console.log("No Data :", Response.data);
                }
            }).finally(() => {
                setloading(false);
            });
    }

    useEffect(() => {
        GetSubCategorieProductform();

    }, []);


    //-------Catégorie Datas qui n'on pas de sousCatégorie--------------------------

    const GetCategorieProduct = () => {


        axios.get('http://localhost:80/CecilehorizonDigitAPI/config/getCategorieProductform', {
            withCredentials: true
        }).then(
            function (Response) {

                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);
                            setCategories(token);

                            // setquery([]);
                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else {
                    console.log("No Data :", Response.data);
                }
            }).finally(() => {
                setloading(false);
            });
    }

    useEffect(() => {
        GetCategorieProduct();

    }, []);


    //3️⃣ Gérer l’ajout d’images (onDrop)
    const onDrop = (acceptedFiles) => {
        const newImages = acceptedFiles.map((file) =>
            Object.assign(file, { preview: URL.createObjectURL(file) })

            /*Object.assign : Cette méthode copie les propriétés d'un ou 
              plusieurs objets source vers un objet cible. Ici, elle copie 
              une nouvelle propriété preview (qui contient l'URL générée) 
              dans l'objet file. Cela permet d'étendre l'objet file avec 
              une nouvelle information sans en créer un tout nouveau.*/
        );
        setImages(prev => [...prev, ...newImages])  // Ajoute les nouvelles images san supprimer les anciens

    }

    //4️⃣ Configurer useDropzone(pour gérer le glisser-déposer)

    /*getRootProps: Cette fonction retourne des propriétés et des gestionnaires d'événements 
    que vous appliquez à l'élément principal ou conteneur de la dropzone (comme un <div>). 
    
    getRootProps() → Gère le glisser-déposer.
    getInputProps() → Gère le champ <input type="file" />.
    Icône UploadCloud et texte d’explication.*/

    const { getInputProps, getRootProps } = useDropzone({
        onDrop,
        accept: { "image/png": [], "image/jpeg": [] },   // Accepte uniquement PNG et JPEG
        maxSize: 1 * 1024 * 1024,                         // 1 Mo max par image
    });

    //5️⃣ Fonction pour supprimer une image
    const removeImage = (index) => {
        setImages((prev) => prev.filter((_, i) => i !== index));
    }


    //--------------fermer le modal--------------------
    const handleFormclickOutside = (event) => {
        if (RefcloseModal.current && !RefcloseModal.current.contains(event.target)) {
            closeModalPublishProduct();
        }
    }

    useEffect(() => {
        document.addEventListener('mousedown', handleFormclickOutside);

        return () => {
            document.removeEventListener('mousedown', handleFormclickOutside);
        };
    }, []);

    const handleMouseDown = () => {
        setUploaderContainer(false); // Change l'état sans bloquer le click du dropzone
    };

    return (

        <div className="modal-overlayProductAdd">

            <div className="modal-contentProductAdd" ref={RefcloseModal}>
                <div onClick={closeModalPublishProduct} className="closeModalProductAdd"><FontAwesomeIcon icon={faTimes}></FontAwesomeIcon></div>
                <div className="form-Content">
                    <form onSubmit={handleSubmit}>
                        <div className='formInput'>
                            <div className="uploader-container">
                                <div {...getRootProps()} className={`dropzone ${!UploaderContainer ? "dropzone" : "dropzone1"}`} onMouseDown={handleMouseDown}>
                                    <input {...getInputProps()} />
                                    <UploadCloud size={40} className="upload-icon" />
                                    <p className="upload-text">Cliquez pour télécharger ou glisser-déposer</p>
                                    <p className="upload-info">PNG, JPG ou JPEG (Max: 1Mo)</p>
                                </div>

                                {Images.length > 0 && (
                                    <div className="preview-container">
                                        {Images.map((file, index) =>
                                            <div key={index} className="image-preview">
                                                <img src={file.preview} alt="preview" />
                                                <button className="delete-button" onClick={() => removeImage(index)}>
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        )}

                                    </div>
                                )}

                            </div>
                        </div>

                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 1 ? '4px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="ProductName">Nom*</label></legend>
                                <input
                                    type="text"
                                    id="ProductName"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Nom du produit"
                                    onFocus={() => handleFocus(1)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="off"
                                    name='ProductName'
                                    value={Inputs.ProductName}
                                    required
                                />
                            </fieldset>
                        </div>

                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 2 ? '4px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="Categorie">Catégorie*</label></legend>

                                <select
                                    value={selectedCategory}
                                    onChange={(e) => handleChange(e)}
                                    disabled={!!selectedSubCategory}
                                    onFocus={() => handleFocus(2)}
                                    onBlur={() => setIsInputFocus(0)}
                                    id="Categorie"
                                    name='Categorie'
                                    required
                                ><option value="">-- Choisissez une catégorie --</option>
                                    {Categories.length > 0 ? (

                                        Categories.map((Categorie, index) =>
                                            <option value={Categorie.CategorieID} key={index}>{Categorie.CategorieName}</option>
                                        )
                                    ) : <option value="">-- No data --</option>
                                    }

                                </select>
                            </fieldset>
                        </div>
                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 3 ? '4px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="SubCategorie">Sous-Categorie*</label></legend>
                                <select
                                    value={selectedSubCategory}
                                    onChange={(e) => handleChange(e)}
                                    disabled={!!selectedCategory}
                                    onFocus={() => handleFocus(3)}
                                    onBlur={() => setIsInputFocus(0)}
                                    id="SubCategorie"
                                    name='SubCategorie'
                                    required
                                >
                                    <option value="">-- Choisissez une sous-catégorie --</option>
                                    {SubCategories.length > 0 ? (

                                        SubCategories.map((SubCategorie, index) =>
                                            <option value={SubCategorie.SubcategorieID} key={index}>{SubCategorie.SubcategorieName}</option>
                                        )
                                    ) : <option value="">-- No data --</option>
                                    }

                                </select>
                            </fieldset>
                        </div>

                        <div className='formInput'>
                            <fieldset id="textarea" style={{ border: IsInputFocus === 2 ? '4px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="Description">Description*</label></legend>
                                <textarea
                                    id="Description"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Description"
                                    onFocus={() => handleFocus(2)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="off"
                                    name="Description"
                                    value={Inputs.Description}
                                    required
                                ></textarea>
                            </fieldset>

                        </div>

                        <div className='formInput'>
                            <fieldset id="textarea" style={{ border: IsInputFocus === 3 ? '4px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="Designation">Designation*</label></legend>
                                <textarea
                                    id="Designation"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Designation"
                                    onFocus={() => handleFocus(3)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="off"
                                    name="Designation"
                                    value={Inputs.Designation}
                                    required
                                ></textarea>
                            </fieldset>

                        </div>

                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 4 ? '4px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="Stock">Stock*</label></legend>
                                <input
                                    type="number"
                                    id="Stock"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Stock"
                                    onFocus={() => handleFocus(4)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="off"
                                    name="Stock"
                                    value={Inputs.Stock}
                                    required
                                />
                            </fieldset>

                        </div>
                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 5 ? '4px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="Price">Prix d'approvisionnement*</label></legend>
                                <input
                                    type="number"
                                    id="Price"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Prix d'approvisionnement"
                                    onFocus={() => handleFocus(5)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="off"
                                    name="SupplyPrice"
                                    value={Inputs.SupplyPrice}
                                    required
                                />
                            </fieldset>

                        </div>


                        <div className='ProductAdd-Content'>

                            <button
                                disabled={loading}
                                style={{ cursor: loading ? "not-allowed" : "pointer" }}
                                className="Btn_ProductAdd"
                            >
                                <div className="btn-content">
                                    <span className="btn-text">
                                        {!loading ? <span>Publier</span> : <span>Chargement</span>}
                                    </span>
                                    <span className="btn-loader">{loading && <ButtonLoader />}</span>
                                </div>
                            </button>
                            {message && <ApiResponseToast message={message} type={messageType} onClose={() => setMessage(null)} />}

                        </div>


                    </form>

                </div>

            </div>
        </div>
    )
}