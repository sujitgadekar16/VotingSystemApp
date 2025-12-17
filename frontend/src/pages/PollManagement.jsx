import React, { Component } from 'react';
import api from '../services/api.service';
import { FaTrash, FaEdit, FaPlus } from 'react-icons/fa';
import { ToastContext } from '../context/ToastContext';
import { ConfirmationContext } from '../context/ConfirmationContext';
import '../styles/user-management.scss';

class PollManagementContent extends Component {
    state = {
        polls: [],
        showModal: false,
        isEditing: false,
        currentPollId: null,
        newPoll: { title: '', description: '', endDate: '', options: ['', ''] },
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
            this.props.addToast("Failed to fetch polls", "error");
            this.setState({ loading: false });
        }
    };

    handleInputChange = (e) => {
        const { name, value } = e.target;
        this.setState(prevState => ({
            newPoll: { ...prevState.newPoll, [name]: value }
        }));
    };

    handleOptionChange = (index, value) => {
        const newOptions = [...this.state.newPoll.options];
        newOptions[index] = value;
        this.setState(prevState => ({
            newPoll: { ...prevState.newPoll, options: newOptions }
        }));
    };

    addOption = () => {
        this.setState(prevState => ({
            newPoll: { ...prevState.newPoll, options: [...prevState.newPoll.options, ''] }
        }));
    };

    removeOption = (index) => {
        const newOptions = this.state.newPoll.options.filter((_, i) => i !== index);
        this.setState(prevState => ({
            newPoll: { ...prevState.newPoll, options: newOptions }
        }));
    };

    openModal = (poll = null) => {
        if (poll) {
            this.setState({
                showModal: true,
                isEditing: true,
                currentPollId: poll.id,
                newPoll: {
                    title: poll.title,
                    description: poll.description,
                    endDate: poll.endDate,
                    options: poll.options.map(o => o.text)
                }
            });
        } else {
            this.setState({
                showModal: true,
                isEditing: false,
                currentPollId: null,
                newPoll: { title: '', description: '', endDate: '', options: ['', ''] }
            });
        }
    };

    closeModal = () => {
        this.setState({ showModal: false, isEditing: false, currentPollId: null });
    };

    handleSubmit = async (e) => {
        e.preventDefault();
        const { isEditing, currentPollId, newPoll } = this.state;
        const { addToast } = this.props;

        try {
            if (isEditing) {
                await api.put(`/polls/${currentPollId}`, newPoll);
                addToast("Poll updated successfully", "success");
            } else {
                await api.post('/polls', newPoll);
                addToast("Poll created successfully", "success");
            }
            this.closeModal();
            this.fetchPolls();
        } catch (error) {
            addToast("Operation failed: " + (error.response?.data?.message || error.message), "error");
        }
    };

    deletePoll = async (id) => {
        const { confirm } = this.props;
        const isConfirmed = await confirm({
            title: 'Delete Poll',
            message: 'Are you sure you want to delete this poll? This action cannot be undone.',
            confirmText: 'Delete',
            isDanger: true
        });

        if (isConfirmed) {
            try {
                await api.delete(`/polls/${id}`);
                this.props.addToast("Poll deleted successfully", "success");
                this.fetchPolls();
            } catch (error) {
                this.props.addToast("Failed to delete poll", "error");
            }
        }
    };

    render() {
        const { polls, showModal, newPoll, loading, isEditing } = this.state;

        if (loading) return <div>Loading...</div>;

        return (
            <div className="user-management">
                <div className="page-header">
                    <h2>Poll Management</h2>
                    <button className="btn-primary" onClick={() => this.openModal()}>
                        <FaPlus /> Create Poll
                    </button>
                </div>

                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Description</th>
                            <th>End Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {polls.map(poll => (
                            <tr key={poll.id}>
                                <td>{poll.title}</td>
                                <td>{poll.description}</td>
                                <td>{new Date(poll.endDate).toLocaleDateString()}</td>
                                <td>
                                    <button className="btn-icon" onClick={() => this.openModal(poll)}><FaEdit /></button>
                                    <button className="btn-icon delete" onClick={() => this.deletePoll(poll.id)}><FaTrash /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {showModal && (
                    <div className="modal-overlay">
                        <div className="modal">
                            <h3>{isEditing ? 'Edit Poll' : 'Create Poll'}</h3>
                            <form onSubmit={this.handleSubmit}>
                                <div className="form-group">
                                    <label>Title</label>
                                    <input name="title" value={newPoll.title} onChange={this.handleInputChange} required />
                                </div>
                                <div className="form-group">
                                    <label>Description</label>
                                    <input name="description" value={newPoll.description} onChange={this.handleInputChange} />
                                </div>
                                <div className="form-group">
                                    <label>End Date</label>
                                    <input type="datetime-local" name="endDate" value={newPoll.endDate} onChange={this.handleInputChange} required />
                                </div>
                                <div className="form-group">
                                    <label>Options {isEditing && <small>(Existing options cannot be changed, only new ones added)</small>}</label>
                                    {newPoll.options.map((option, index) => (
                                        <div key={index} style={{ display: 'flex', gap: '5px', marginBottom: '5px' }}>
                                            <input
                                                value={option}
                                                onChange={(e) => this.handleOptionChange(index, e.target.value)}
                                                placeholder={`Option ${index + 1}`}
                                                required
                                                disabled={isEditing && index < (polls.find(p => p.id === this.state.currentPollId)?.options.length || 0)}
                                            />
                                            {(!isEditing || index >= (polls.find(p => p.id === this.state.currentPollId)?.options.length || 0)) && newPoll.options.length > 2 && (
                                                <button type="button" onClick={() => this.removeOption(index)} style={{ color: 'red' }}>X</button>
                                            )}
                                        </div>
                                    ))}
                                    <button type="button" onClick={this.addOption} style={{ fontSize: '0.8rem', marginTop: '5px' }}>+ Add Option</button>
                                </div>
                                <div className="modal-actions">
                                    <button type="button" onClick={this.closeModal}>Cancel</button>
                                    <button type="submit" className="btn-primary">{isEditing ? 'Update' : 'Create'}</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        );
    }
}

const PollManagement = (props) => (
    <ToastContext.Consumer>
        {({ addToast }) => (
            <ConfirmationContext.Consumer>
                {({ confirm }) => <PollManagementContent {...props} addToast={addToast} confirm={confirm} />}
            </ConfirmationContext.Consumer>
        )}
    </ToastContext.Consumer>
);

export default PollManagement;
