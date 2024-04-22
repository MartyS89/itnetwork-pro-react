import React from "react";

const PersonsStatisticTable = ({ personId, personName, revenue  }) => {
    return (
        <div>
            <table className="table table-bordered bg-light">
                <thead className="bg-info text-white">
                    <tr>
                        <th>Id společnosti</th>
                        <th>Název společnosti</th>
                        <th>Fakturované příjmy</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>{personId}</td>
                        <td>{personName}</td>
                        <td>{revenue} Kč</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

export default PersonsStatisticTable;   