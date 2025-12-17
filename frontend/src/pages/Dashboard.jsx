import React, { Component } from 'react';
import api from '../services/api.service';
import { Bar, Pie, Line, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    Filler
} from 'chart.js';
import '../styles/dashboard.scss';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    Filler
);

class Dashboard extends Component {
    state = {
        stats: null,
        loading: true
    };

    componentDidMount() {
        this.fetchData();
    }

    fetchData = async () => {
        try {
            const response = await api.get('/dashboard/stats');
            this.setState({ stats: response.data.data, loading: false });
        } catch (error) {
            console.error("Error fetching dashboard data", error);
            this.setState({ loading: false });
        }
    };

    render() {
        const { stats, loading } = this.state;

        if (loading) return <div className="loading">Loading dashboard...</div>;
        if (!stats) return <div className="error">Failed to load dashboard data.</div>;

        const {
            totalPolls,
            activePolls,
            totalUsers,
            totalVotes,
            roleDistribution,
            pollsCreatedTrend,
            votesCastTrend,
            topPolls
        } = stats;

        // User Distribution (Pie)
        const roleData = {
            labels: ['Super Admin', 'Company Admin', 'Employee'],
            datasets: [{
                data: [
                    roleDistribution.SUPER_ADMIN || 0,
                    roleDistribution.COMPANY_ADMIN || 0,
                    roleDistribution.EMPLOYEE || 0
                ],
                backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
                hoverOffset: 4
            }]
        };

        // Activity Trends (Line)
        const trendLabels = Object.keys(pollsCreatedTrend);
        const activityData = {
            labels: trendLabels,
            datasets: [
                {
                    label: 'Polls Created',
                    data: Object.values(pollsCreatedTrend),
                    borderColor: '#36A2EB',
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Votes Cast',
                    data: Object.values(votesCastTrend),
                    borderColor: '#FF6384',
                    backgroundColor: 'rgba(255, 99, 132, 0.2)',
                    tension: 0.4,
                    fill: true
                }
            ]
        };

        // Top Polls (Bar)
        const topPollsData = {
            labels: topPolls.map(p => p.title.length > 15 ? p.title.substring(0, 15) + '...' : p.title),
            datasets: [{
                label: 'Votes',
                data: topPolls.map(p => p.voteCount),
                backgroundColor: 'rgba(75, 192, 192, 0.6)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1
            }]
        };

        // Poll Status (Doughnut)
        const pollStatusData = {
            labels: ['Active', 'Ended'],
            datasets: [{
                data: [activePolls, totalPolls - activePolls],
                backgroundColor: ['#2ecc71', '#95a5a6'],
                hoverOffset: 4
            }]
        };

        return (
            <div className="dashboard">
                <h1>Dashboard Overview</h1>

                <div className="stats-grid">
                    <div className="stat-card">
                        <h3>Total Polls</h3>
                        <p className="stat-value">{totalPolls}</p>
                    </div>
                    <div className="stat-card">
                        <h3>Active Polls</h3>
                        <p className="stat-value">{activePolls}</p>
                    </div>
                    <div className="stat-card">
                        <h3>Total Users</h3>
                        <p className="stat-value">{totalUsers}</p>
                    </div>
                    <div className="stat-card">
                        <h3>Total Votes</h3>
                        <p className="stat-value">{totalVotes}</p>
                    </div>
                </div>

                <div className="charts-grid">
                    <div className="chart-card wide">
                        <h3>Activity Trends (Last 7 Days)</h3>
                        <div className="chart-wrapper">
                            <Line data={activityData} options={{ responsive: true, maintainAspectRatio: false }} />
                        </div>
                    </div>

                    <div className="chart-card">
                        <h3>User Distribution</h3>
                        <div className="chart-wrapper">
                            <Pie data={roleData} options={{ responsive: true, maintainAspectRatio: false }} />
                        </div>
                    </div>

                    <div className="chart-card">
                        <h3>Poll Status</h3>
                        <div className="chart-wrapper">
                            <Doughnut data={pollStatusData} options={{ responsive: true, maintainAspectRatio: false }} />
                        </div>
                    </div>

                    <div className="chart-card wide">
                        <h3>Top 5 Popular Polls</h3>
                        <div className="chart-wrapper">
                            <Bar data={topPollsData} options={{ responsive: true, maintainAspectRatio: false, indexAxis: 'y' }} />
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export default Dashboard;
