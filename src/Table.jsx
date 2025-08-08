import { useEffect, useState } from "react";

const Table = ({ data }) => {
  const [tableData, setTableData] = useState(data);

  useEffect(() => {
    setTableData(data);
  }, [data]);

  return (
    <div className="overflow-x-auto">
      <h1 className="text-3xl font-semibold mb-4">Table des notes</h1>
      {tableData.length > 0 && (
        <h2 className="text-xl font-bold mb-2">
          {tableData[0]?.full_name} | {tableData[1]?.academic_year}
        </h2>
      )}

      <table className="min-w-full bg-white shadow-md rounded-lg">
        <thead className="bg-gray-300">
          <tr>
            <th className="py-3 px-5 border-b-2 border-gray-300">Unité</th>
            <th className="py-3 px-5 border-b-2 border-gray-300">Cours</th>
            <th className="py-3 px-5 border-b-2 border-gray-300">Catégorie</th>
            <th className="py-3 px-5 border-b-2 border-gray-300">Coefficient</th>
            <th className="py-3 px-5 border-b-2 border-gray-300">Note</th>
          </tr>
        </thead>
        <tbody>
          {tableData.map((row, index) => (
            <tr key={index} className="text-center hover:bg-gray-100">
              <td className="py-3 px-5 border-b">{row.unit_title}</td>
              <td className="py-3 px-5 border-b">{row.course_name}</td>
              <td className="py-3 px-5 border-b">{row.course_category}</td>
              <td className="py-3 px-5 border-b">{row.coefficient}</td>
              <td className="py-3 px-5 border-b">{row.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
