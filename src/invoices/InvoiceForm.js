    import React, {useEffect, useState} from "react";
    import {useNavigate, useParams} from "react-router-dom";

    import {apiGet, apiPost, apiPut} from "../utils/api";

    import InputField from "../components/InputField";
    import InputCheck from "../components/InputCheck";
    import FlashMessage from "../components/FlashMessage";
    import InputSelect from "../components/InputSelect";

    const InvoiceForm = () => {
        const navigate = useNavigate();
        const {id} = useParams();
        const [invoice, setInvoice] = useState({
            invoiceNumber: "",
            seller: "",
            buyer: "",
            issued: "",
            dueDate: "",
            product: "",
            price: "",
            vat: "",
            note: ""
        });
        const [sentState, setSent] = useState(false);
        const [successState, setSuccess] = useState(false);
        const [errorState, setError] = useState(null);
        const [persons, setPersons] = useState([]);

        useEffect(() => {
            apiGet("/api/persons").then((data) => setPersons(data));
            
            if (id) {
            apiGet("/api/invoices/" + id).then((data) => setInvoice(data));
            }
        }, [id]);
        

        const handleSubmit = (e) => {
            e.preventDefault();

            (id ? apiPut("/api/invoices/" + id, invoice) : apiPost("/api/invoices", invoice))
                .then((data) => {
                    setSent(true);
                    setSuccess(true);
                    navigate("/invoices");
                })
                .catch((error) => {
                    console.log(error.message);
                    setError(error.message);
                    setSent(true);
                    setSuccess(false);
                });
        };

        const sent = sentState;
        const success = successState;

        return (
            <div>
                <h1>{id ? "Upravit" : "Vytvořit"} fakturaci</h1>
                <hr/>
                {errorState ? (
                    <div className="alert alert-danger">{errorState}</div>
                ) : null}
                {sent && (
                    <FlashMessage
                        theme={success ? "success" : ""}
                        text={success ? "Uložení fakturace proběhlo úspěšně." : ""}
                    />
                )}
                <form onSubmit={handleSubmit}>


                    <InputField
                        required={true}
                        type="number"
                        name="invoiceNumber"
                        label="Číslo faktury"
                        value={invoice.invoiceNumber}
                        handleChange={(e) => {
                            setInvoice({ ...invoice, invoiceNumber: e.target.value });
                        }}
                    />


                    <InputSelect
                        required={true}
                        multiple={false}
                        name="seller"
                        items={persons}
                        label="Dodavatel"
                        value={invoice.seller._id}
                        handleChange={(e) => {
                            setInvoice({ ...invoice, seller: { _id: e.target.value } });
                        }} 
                    />

                    <InputSelect
                        required={true}
                        multiple={false}
                        name="buyer"
                        items={persons}
                        label="Odběratel"
                        value={invoice.buyer._id}
                        handleChange={(e) => {
                            setInvoice({ ...invoice, buyer: { _id: e.target.value } });
                        }} 
                    />

                    <InputField
                        required={true}
                        type="date"
                        name="issued"
                        label="Datum vystavení"
                        value={invoice.issued}
                        handleChange={(e) => {
                            setInvoice({ ...invoice, issued: e.target.value });
                        }}
                    />

                    <InputField
                        required={true}
                        type="date"
                        name="dueDate"
                        label="Datum splatnosti"
                        value={invoice.dueDate}
                        handleChange={(e) => {
                            setInvoice({ ...invoice, dueDate: e.target.value });
                        }}
                    />

                    <InputField
                        required={true}
                        type="text"
                        name="product"
                        label="Produkt"
                        value={invoice.product}
                        handleChange={(e) => {
                            setInvoice({ ...invoice, product: e.target.value });
                        }}
                    />

                    <InputField
                        required={true}
                        type="number"
                        name="price"
                        label="Cena"
                        value={invoice.price}
                        handleChange={(e) => {
                            setInvoice({ ...invoice, price: e.target.value });
                        }}
                    />

                    <InputField
                        required={true}
                        type="number"
                        name="vat"
                        label="VAT"
                        value={invoice.vat}
                        handleChange={(e) => {
                            setInvoice({ ...invoice, vat: e.target.value });
                        }}
                    />

                    <InputField
                        required={true}
                        type="text"
                        name="note"
                        label="Poznámka"
                        value={invoice.note}
                        handleChange={(e) => {
                            setInvoice({ ...invoice, note: e.target.value });
                        }}
                    />

                    <input type="submit" className="btn btn-primary" value="Uložit"/>
                </form>
            </div>
        );
    };

    export default InvoiceForm;