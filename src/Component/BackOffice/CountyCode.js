import { useState } from "react";
import cm from "../../Assetes/flags/flags2/cm.svg";
import ci from "../../Assetes/flags/flags2/ci.svg";
import ga from "../../Assetes/flags/flags2/ga.svg";
import sn from "../../Assetes/flags/flags2/sn.svg";
import "../../Style/BackOffice/CountryCode.css";

export default function CountryCode() {
    const countries = [
        { code: "CM", name: "Cameroun", dialCode: "+237", flag: cm },
        { code: "CI", name: "Côte d'ivoir", dialCode: "+225", flag: ci },
        { code: "GA", name: "Gabon", dialCode: "+241", flag: ga },
        { code: "SN", name: "Sénégal", dialCode: "+221", flag: sn }
    ];

    const [selectedCountry, setSelectedCountry] = useState(countries);
    const [flag, setFlag] = useState(cm);

    const OptionSelect = (code) => {
        const selected = countries.find(country => country.code === code);
        if (selected) {
            setFlag(selected.flag);
        }
    };

    return (
        <div className="countrieCode"> 
            <img src={flag} alt="" style={{width: "20px", marginRight: "10px"}} />
            <select onChange={(e)=>OptionSelect(e.target.value)} >
                {
                    selectedCountry.map((country, key) =>
                        <option key={key} value={country.code} >
                            ({country.dialCode})
                        </option>
                    )
                }
            </select>
        </div>
    );
}
