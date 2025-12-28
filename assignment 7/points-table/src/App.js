import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const url = 'https://my-json-server.typicode.com/FreSauce/json-ipl/data';
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then((data) => {
        console.log('Fetched IPL data:', data);
        // Data expected to be an array of team objects.
        // Normalize NRR to number and sort ascending by NRR.
        const normalized = (data || []).map((t) => {
          const raw = t.NRR ?? t.nrr ?? t.nrrValue ?? t.netRunRate ?? '';
          let nrrNum = 0;
          if (typeof raw === 'number') nrrNum = raw;
          else if (typeof raw === 'string') {
            const cleaned = raw.replace('+', '').trim();
            nrrNum = parseFloat(cleaned) || 0;
          }
          return { ...t, _nrrNum: nrrNum };
        });

        normalized.sort((a, b) => a._nrrNum - b._nrrNum);
        setTeams(normalized);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Failed to fetch');
        setLoading(false);
      });
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>IPL 2022 Points Table (sorted by NRR ascending)</h1>
      </header>

      <main className="App-main">
        {loading && <p>Loading data...</p>}
        {error && <p className="error">Error: {error}</p>}

        {!loading && !error && (
          <div>
            {teams.length === 0 ? (
              <p>No data received from API. Check console/network for details.</p>
            ) : (
              <div className="table-wrapper">
                <table className="points-table">
              <thead>
                <tr>
                  <th>Pos</th>
                  <th>Team</th>
                  <th>Matches</th>
                  <th>Won</th>
                  <th>Lost</th>
                  <th>Tied</th>
                  <th>NRR</th>
                  <th>Points</th>
                </tr>
              </thead>
              <tbody>
                {teams.map((team, idx) => (
                  <tr key={team.No ?? team.Team ?? idx}>
                    <td>{team.No ?? idx + 1}</td>
                    <td>{team.Team ?? '—'}</td>
                    <td>{team.Matches ?? team.Played ?? '-'}</td>
                    <td>{team.Won ?? team.W ?? '-'}</td>
                    <td>{team.Lost ?? team.L ?? '-'}</td>
                    <td>{team.Tied ?? '-'}</td>
                    <td>{(team.NRR !== undefined && team.NRR !== null) ? team.NRR : team._nrrNum}</td>
                    <td>{team.Points ?? team.Pts ?? '-'}</td>
                  </tr>
                ))}
              </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
