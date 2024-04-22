import React from "react";

const InvoicesStatisticTable = ({ currentYearSum, allTimeSum, invoicesCount }) => {
    return (
        <div>
            <table className="table table-bordered bg-light">
                <thead className="bg-success text-white">
                    <tr>
                        <th>Součet cen za letošní rok</th>
                        <th>Součet cen za všechny roky</th>
                        <th>Počet faktur v databázi</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>{currentYearSum} Kč</td>
                        <td>{allTimeSum} Kč</td>
                        <td>{invoicesCount} Ks</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

export default InvoicesStatisticTable;