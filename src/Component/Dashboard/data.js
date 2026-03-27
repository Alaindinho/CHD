export const statsData = [
  { title: "Chiffre d'affaire", value: 12500, change: 3.2 },
  { title: "Commissions", value: 2200, change: 5.4 },
  { title: "Nombre de filleuls", value: 35, change: 7.8 },
  { title: "Total des ventes", value: 250, change: 4.6 },
];

export const transactions = [
  { name: "Vente directe", date: "Sep 12", type: "Parrainage", amount: 200 },
  { name: "Vente directe", date: "Sep 10", type: "Parrainage", amount: 150 },
  { name: "Parrainage", date: "Sep 10", type: "Parrainage", amount: 300 },
];

export const newReferrals = [
  { name: "Sarah Dubois", date: "September 10" },
  { name: "Jullen Martin", date: "September 9" },
  { name: "Emma Lefevre", date: "September 8" },
];


// {"Status":2,"Message":"Exception captur\u00e9e : PDOException: SQLSTATE[42S22]: Column not found: 1054 Unknown column 'CommandeDate' in 'where clause' in C:\\xampp\\htdocs\\CecilehorizonDigitAPI\\Includefiles\\get_Change.php:55\nStack trace:\n#0 C:\\xampp\\htdocs\\CecilehorizonDigitAPI\\Includefiles\\get_Change.php(55): PDOStatement->execute(Array)\n#1 C:\\xampp\\htdocs\\CecilehorizonDigitAPI\\config\\index.php(549): getChange(Object(PDO), NULL)\n#2 {main}"}
