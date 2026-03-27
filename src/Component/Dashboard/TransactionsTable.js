import React from "react";

const TransactionsTable = ({ data }) => {
  return (
    <div className="table-card">
      <h3>Dernières transactions</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer Name</th>
            <th>AMOUNT</th>
            <th>DATE</th>
            <th>DIRECTION</th>
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((transaction) => (
              <tr key={transaction.TransactionID}>
                <td>{transaction.PaiementID}</td>
                <td>{transaction.CustomerName}</td>
                <td>{transaction.Amount}</td>
                <td>{transaction.TransactionDate}</td>
                <td><span className="Direction" style={{ backgroundColor: transaction.Direction === 0 ? ' #28a745' : transaction.Direction === 1 ? ' #ffa94d' : ' #f44336' }}>{transaction.Direction === 0 ? <span>IN</span> : transaction.Direction === 1 ? <span>OUT</span> : <span>REJETE</span>}</span></td>
              </tr>
            ))) :
            <tr>
              <td colSpan="5" className="vide">VIDE</td>
            </tr>
          }
        </tbody>

      </table>
    </div>
  );
};

export default TransactionsTable;
