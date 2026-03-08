import { useState, useEffect, useCallback } from 'react';
import { FiClock, FiUser, FiTruck, FiRefreshCw } from 'react-icons/fi';
import { toast } from 'react-toastify';
import serviceJobService from '../services/serviceJobService';
import { formatRelativeTime } from '../utils/formatters';

const LiveServiceBoard = () => {
  const [jobs, setJobs] = useState({ pending: [], 'in-progress': [], completed: [] });
  const [loading, setLoading] = useState(true);

  // Use useCallback to avoid creating a new function each render
  const fetchJobs = useCallback(async () => {
    try {
      setLoading(true);
      const response = await serviceJobService.getActiveJobs();
      const grouped = { pending: [], 'in-progress': [], completed: [] };
      (response.data || []).forEach(job => {
        if (grouped[job.status]) grouped[job.status].push(job);
      });
      setJobs(grouped);
    } catch (error) {
      console.error('Fetch jobs error:', error);
      toast.error('Failed to fetch service jobs');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchJobs();
    const interval = setInterval(fetchJobs, 30000); // Refresh every 30s
    return () => clearInterval(interval); // Cleanup on unmount
  }, [fetchJobs]);

  const handleStatusChange = async (jobId, newStatus) => {
    try {
      await serviceJobService.updateJobStatus(jobId, { status: newStatus });
      toast.success('Status updated');
      fetchJobs();
    } catch (error) {
      console.error(error);
      toast.error('Failed to update status');
    }
  };

  const ServiceCard = ({ job }) => (
    <div className="service-card">
      <div className="service-card-header">
        <div className="service-vehicle">
          <FiTruck /> {job.vehicleNumber}
        </div>
        <span className={`badge badge-${job.priority === 'high' ? 'danger' : 'info'}`}>
          {job.priority}
        </span>
      </div>
      <div className="service-customer">
        <FiUser /> {job.customerName}
      </div>
      <div className="service-type">{job.serviceType}</div>
      <div className="service-technician">
        Assigned: {job.assignedTo || 'Unassigned'}
      </div>
      <div className="service-time">
        <FiClock /> {formatRelativeTime(job.startTime)}
      </div>
      <div className="service-actions">
        {job.status === 'pending' && (
          <button className="btn-sm btn-primary" onClick={() => handleStatusChange(job.id, 'in-progress')}>
            Start
          </button>
        )}
        {job.status === 'in-progress' && (
          <button className="btn-sm btn-accent" onClick={() => handleStatusChange(job.id, 'completed')}>
            Complete
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1 className="page-title">Live Service Board</h1>
          <p className="page-subtitle">Track ongoing services in real-time</p>
        </div>
        <button className="btn btn-outline" onClick={fetchJobs} disabled={loading}>
          <FiRefreshCw /> {loading ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      <div className="kanban-board">
        {['pending', 'in-progress', 'completed'].map(status => (
          <div className="kanban-column" key={status}>
            <div className={`kanban-header ${status}`}>
              <h3>{status === 'in-progress' ? 'In Progress' : status.charAt(0).toUpperCase() + status.slice(1)}</h3>
              <span className="count">{jobs[status]?.length || 0}</span>
            </div>
            <div className="kanban-cards">
              {jobs[status]?.length ? (
                jobs[status].map(job => <ServiceCard key={job.id} job={job} />)
              ) : (
                <p className="empty-column">No jobs</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LiveServiceBoard;
