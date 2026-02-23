import React from 'react';

export const Table = ({ columns, data, keyExtractor }) => {
    return (
        <div className="table-container">
            <table className="table">
                <thead>
                    <tr>
                        {columns.map((col, index) => (
                            <th key={index}>{col.header}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} style={{ textAlign: 'center' }}>Aucune donnée disponible</td>
                        </tr>
                    ) : (
                        data.map((row) => (
                            <tr key={keyExtractor(row)}>
                                {columns.map((col, idx) => (
                                    <td key={idx}>{col.render ? col.render(row) : row[col.accessor]}</td>
                                ))}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};
