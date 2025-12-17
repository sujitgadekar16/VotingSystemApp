import React, { Component } from 'react';
import api from '../services/api.service';
import { ToastContext } from '../context/ToastContext';
import { ConfirmationContext } from '../context/ConfirmationContext';
import '../styles/voting.scss';

class VotingContent extends Component {
    state = {
        polls: [],
        loading: true,
        selectedPoll: null,
        selectedOption: null,
        voteSuccess: false
    };

    componentDidMount() {
        this.fetchActivePolls();
    }

    fetchActivePolls = async () => {
        try {
            const response = await api.get('/polls');
            const activePolls = response.data.data.filter(p => new Date(p.endDate) > new Date());
            this.setState({ polls: activePolls, loading: false });
        } catch (error) {
            this.props.addToast("Error fetching polls", "error");
            this.setState({ loading: false });
        }
    };

    handlePollSelect = (poll) => {
        this.setState({ selectedPoll: poll, selectedOption: null, voteSuccess: false });
    };

    handleOptionSelect = (optionId) => {
        this.setState({ selectedOption: optionId });
    };

    submitVote = async () => {
        const { selectedPoll, selectedOption } = this.state;
        const { confirm, addToast } = this.props;

        if (!selectedOption) return;

        const selectedOptionText = selectedPoll.options.find(o => o.id === selectedOption)?.text;

        const isConfirmed = await confirm({
            title: 'Confirm Vote',
            message: `Are you sure you want to vote for "${selectedOptionText}"? This cannot be changed later.`,
            confirmText: 'Vote',
            isDanger: false
        });

        if (isConfirmed) {
            try {
                await api.post(`/polls/${selectedPoll.id}/vote`, { optionId: selectedOption });
                this.setState({ voteSuccess: true });
                addToast("Vote submitted successfully!", "success");
            } catch (error) {
                addToast("Vote failed: " + (error.response?.data?.message || "You may have already voted."), "error");
            }
        }
    };

    render() {
        const { polls, loading, selectedPoll, selectedOption, voteSuccess } = this.state;

        if (loading) return <div>Loading active polls...</div>;

        if (voteSuccess) {
            return (
                <div className="voting-container success">
                    <h2>Thank you for voting!</h2>
                    <button onClick={() => this.setState({ voteSuccess: false, selectedPoll: null })}>Back to Polls</button>
                </div>
            );
        }

        if (selectedPoll) {
            return (
                <div className="voting-container">
                    <button className="back-btn" onClick={() => this.setState({ selectedPoll: null })}>← Back</button>
                    <h2>{selectedPoll.title}</h2>
                    <p className="description">{selectedPoll.description}</p>

                    <div className="options-list">
                        {selectedPoll.options.map(option => (
                            <div
                                key={option.id}
                                className={`option-card ${selectedOption === option.id ? 'selected' : ''}`}
                                onClick={() => this.handleOptionSelect(option.id)}
                            >
                                {option.text}
                            </div>
                        ))}
                    </div>

                    <button
                        className="vote-btn"
                        disabled={!selectedOption || selectedPoll.voted}
                        onClick={this.submitVote}
                    >
                        {selectedPoll.voted ? 'You have already voted' : 'Submit Vote'}
                    </button>
                </div>
            );
        }

        return (
            <div className="voting-container">
                <h2>Active Polls</h2>
                <div className="polls-grid">
                    {polls.length === 0 ? <p>No active polls at the moment.</p> :
                        polls.map(poll => (
                            <div key={poll.id} className={`poll-card ${poll.voted ? 'voted' : ''}`} onClick={() => this.handlePollSelect(poll)}>
                                <div className="card-header">
                                    <h3>{poll.title}</h3>
                                    {poll.voted && <span className="voted-badge">Voted</span>}
                                </div>
                                <p>Ends: {new Date(poll.endDate).toLocaleDateString()}</p>
                            </div>
                        ))
                    }
                </div>
            </div>
        );
    }
}

const Voting = (props) => (
    <ToastContext.Consumer>
        {({ addToast }) => (
            <ConfirmationContext.Consumer>
                {({ confirm }) => <VotingContent {...props} addToast={addToast} confirm={confirm} />}
            </ConfirmationContext.Consumer>
        )}
    </ToastContext.Consumer>
);

export default Voting;
