import React, { useEffect, useState } from "react";
import { apiGet } from "../utils/api";
import InvoicesStatisticTable from "./InvoicesStatisticTable";
import PersonsStatisticTable from "./PersonsStatisticTable";

const StatisticIndex = () => {
    const [invoiceStatistics, setInvoiceStatistics] = useState({}); 
    const [personStatistics, setPersonStatistics] = useState([]);

    useEffect(() => {
        apiGet("/api/invoices/statistics").then((data) => setInvoiceStatistics(data))
        apiGet("/api/persons/statistics").then((data) => setPersonStatistics(data))
    }, []);

    return (
        <div>
            <h1>Obecné statistiky pro faktury</h1>
            <InvoicesStatisticTable
                currentYearSum={invoiceStatistics.currentYearSum}
                allTimeSum={invoiceStatistics.allTimeSum}
                invoicesCount={invoiceStatistics.invoicesCount}
            />
            <h1>Statistiky pro konkrétní společnosti</h1>
            {personStatistics.map((statistic, index) => (
                <PersonsStatisticTable
                    key={index}
                    personId={statistic.personId}
                    personName={statistic.personName}
                    revenue={statistic.revenue}
                />
                ))}
        </div>
    );
};

export default StatisticIndex;