import React, { Component } from 'react';
import api from '../services/api.service';
import { Bar } from 'react-chartjs-2';
import '../styles/voting.scss'; // Reuse styles

class Results extends Component {
    state = {
        polls: [],
        selectedPoll: null,
        results: [],
        loading: true
    };

    componentDidMount() {
        this.fetchPolls();
    }

    fetchPolls = async () => {
        try {
            const response = await api.get('/polls');
            this.setState({ polls: response.data.data, loading: false });
        } catch (error) {
            console.error("Error fetching polls", error);
            this.setState({ loading: false });
        }
    };

    handlePollSelect = async (poll) => {
        this.setState({ selectedPoll: poll, loading: true });
        try {
            const response = await api.get(`/polls/${poll.id}/results`);
            this.setState({ results: response.data.data, loading: false });
        } catch (error) {
            console.error("Error fetching results", error);
            this.setState({ loading: false });
        }
    };

    render() {
        const { polls, selectedPoll, results, loading } = this.state;

        if (loading && !selectedPoll) return <div>Loading...</div>;

        if (selectedPoll) {
            const chartData = {
                labels: results.map(r => r.optionText),
                datasets: [
                    {
                        label: 'Votes',
                        data: results.map(r => r.voteCount),
                        backgroundColor: 'rgba(54, 162, 235, 0.6)',
                        borderColor: 'rgba(54, 162, 235, 1)',
                        borderWidth: 1,
                    },
                ],
            };

            return (
                <div className="voting-container">
                    <button className="back-btn" onClick={() => this.setState({ selectedPoll: null, results: [] })}>← Back to Polls</button>
                    <h2>Results: {selectedPoll.title}</h2>

                    <div className="chart-container" style={{ background: 'white', padding: '20px', borderRadius: '8px', marginTop: '20px' }}>
                        <Bar data={chartData} options={{ responsive: true, plugins: { legend: { position: 'top' } } }} />
                    </div>
                </div>
            );
        }

        return (
            <div className="voting-container">
                <h2>Poll Results</h2>
                <div className="polls-grid">
                    {polls.map(poll => (
                        <div key={poll.id} className="poll-card" onClick={() => this.handlePollSelect(poll)}>
                            <h3>{poll.title}</h3>
                            <p>View Results</p>
                        </div>
                    ))}
                </div>
            </div>
        );
    }
}

export default Results;
