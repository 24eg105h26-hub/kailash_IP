import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockStorage } from '../utils/storage-new';

// Ensure mock data is initialized (including doctors)
if (mockStorage.init) mockStorage.init();
import { appointmentAPI } from '../utils/api';
import '../styles/AppointmentScheduler.css';

export default function AppointmentScheduler() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [isBooking, setIsBooking] = useState(false);
  const [formData, setFormData] = useState({
    doctorId: '',
    date: '',
    time: '',
    reason: '',
    notes: ''
  });
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [currentUser, setCurrentUser] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (user) {
      setCurrentUser(user);
      loadAppointments(user.id);
      loadDoctors();
    }
  }, []);

  const loadAppointments = (userId) => {
  const loadAppointments = async (userId) => {
    try {
      const res = await appointmentAPI.getMyAppointments(userId);
      setAppointments(res.data);
    } catch (err) {
      setMessage('Failed to load appointments');
    }
  };
  };

  const loadDoctors = () => {
    // Always ensure default doctors are present in localStorage
    let users = mockStorage.getAllUsers ? mockStorage.getAllUsers() : [];
    const defaultDoctors = [
      { id: 'd1', name: 'Dr. Alice Johnson', specialization: 'Cardiology', role: 'doctor' },
      { id: 'd2', name: 'Dr. Bob Lee', specialization: 'Dermatology', role: 'doctor' },
      { id: 'd3', name: 'Dr. Clara Smith', specialization: 'Pediatrics', role: 'doctor' }
    ];
    // Remove any existing with same id to avoid duplicates
    users = users.filter(u => !defaultDoctors.some(d => d.id === u.id));
    users = users.concat(defaultDoctors);
    localStorage.setItem('users', JSON.stringify(users));
    const doctorList = users.filter(u => u.role === 'doctor');
    setDoctors(doctorList);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.doctorId) {
      newErrors.doctorId = 'Please select a doctor';
    }
    if (!formData.date) {
      newErrors.date = 'Date is required';
    } else {
      const selectedDate = new Date(formData.date);
      if (selectedDate < new Date()) {
        newErrors.date = 'Cannot book appointments in the past';
      }
    }
    if (!formData.time) {
      newErrors.time = 'Time is required';
    }
    if (!formData.reason || formData.reason.trim() === '') {
      newErrors.reason = 'Reason for appointment is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleBookAppointment = () => {
    if (validateForm()) {
  const handleBook = async () => {
    if (validateForm()) {
      try {
        const appointment = {
          ...formData,
          userId: currentUser.id,
          status: 'booked',
          createdAt: new Date().toISOString()
        };
        await appointmentAPI.book(appointment);
        setMessage('Appointment booked successfully!');
        setIsBooking(false);
        loadAppointments(currentUser.id);
      } catch (err) {
        setMessage('Failed to book appointment');
      }
    }
  };

      setAppointments(prev => [newAppointment, ...prev]);
      setFormData({
        doctorId: '',
        date: '',
        time: '',
        reason: '',
        notes: ''
      });
      setIsBooking(false);
      setMessage('Appointment booked successfully');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleCancelAppointment = (appointmentId) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      mockStorage.updateAppointment(appointmentId, { status: 'cancelled' });
      loadAppointments(currentUser.id);
      setMessage('Appointment cancelled');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const getFilteredAppointments = () => {
    if (filterStatus === 'all') return appointments;
    return appointments.filter(apt => apt.status === filterStatus);
  };

  const getDoctorName = (doctorId) => {
    const doctor = doctors.find(d => d.id === doctorId);
    return doctor ? doctor.name : 'Unknown Doctor';
  };

  const getDoctorSpecialization = (doctorId) => {
    const doctor = doctors.find(d => d.id === doctorId);
    return doctor && doctor.specialization ? doctor.specialization : 'General';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      scheduled: 'primary',
      completed: 'success',
      cancelled: 'danger',
      rescheduled: 'warning'
    };
    return statusMap[status] || 'secondary';
  };

  const filteredAppointments = getFilteredAppointments();

  return (
    <div className="min-vh-100 bg-white p-4">
      <div className="container-fluid">
        <button
          className="btn btn-outline-secondary mb-4"
          onClick={() => navigate(-1)}
        >
          Back
        </button>

        {message && (
          <div className="alert alert-success alert-dismissible fade show" role="alert">
            {message}
            <button
              type="button"
              className="btn-close"
              onClick={() => setMessage('')}
            />
          </div>
        )}

        <div className="row">
          <div className="col-lg-4 mb-4">
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white border-bottom">
                <h4 className="mb-0 text-dark">Book Appointment</h4>
              </div>
              <div className="card-body">
                {!isBooking ? (
                  <button
                    className="btn btn-light btn-lg w-100 border"
                    onClick={() => setIsBooking(true)}
                  >
                    New Appointment
                  </button>
                ) : (
                  <form>
                    <div className="mb-3">
                      <label className="form-label text-info fw-bold">Select Doctor</label>
                      <select
                        className={`form-select bg-white text-dark border-secondary ${errors.doctorId ? 'is-invalid' : ''}`}
                        name="doctorId"
                        value={formData.doctorId}
                        onChange={handleChange}
                      >
                        <option value="">-- Choose a doctor --</option>
                        {doctors.map(doctor => (
                          <option key={doctor.id} value={doctor.id}>
                            {doctor.name} - {doctor.specialization || 'General'}
                          </option>
                        ))}
                      </select>
                      {errors.doctorId && <div className="invalid-feedback d-block">{errors.doctorId}</div>}
                    </div>

                    <div className="mb-3">
                      <label className="form-label text-info fw-bold">Date</label>
                      <input
                        type="date"
                        className={`form-control bg-white text-dark border-secondary ${errors.date ? 'is-invalid' : ''}`}
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                      />
                      {errors.date && <div className="invalid-feedback d-block">{errors.date}</div>}
                    </div>

                    <div className="mb-3">
                      <label className="form-label text-info fw-bold">Time</label>
                      <input
                        type="time"
                        className={`form-control bg-white text-dark border-secondary ${errors.time ? 'is-invalid' : ''}`}
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                      />
                      {errors.time && <div className="invalid-feedback d-block">{errors.time}</div>}
                    </div>

                    <div className="mb-3">
                      <label className="form-label text-info fw-bold">Reason for Visit</label>
                      <textarea
                        className={`form-control bg-white text-dark border-secondary ${errors.reason ? 'is-invalid' : ''}`}
                        name="reason"
                        value={formData.reason}
                        onChange={handleChange}
                        rows="3"
                        placeholder="Describe your symptoms or reason"
                      />
                      {errors.reason && <div className="invalid-feedback d-block">{errors.reason}</div>}
                    </div>

                    <div className="mb-3">
                      <label className="form-label text-info fw-bold">Additional Notes</label>
                      <textarea
                        className="form-control bg-white text-dark border-secondary"
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        rows="2"
                        placeholder="Any additional information"
                      />
                    </div>

                    <div className="d-flex gap-2">
                      <button
                        type="button"
                        className="btn btn-success flex-grow-1"
                        onClick={handleBookAppointment}
                      >
                        Book
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary flex-grow-1"
                        onClick={() => {
                          setIsBooking(false);
                          setFormData({ doctorId: '', date: '', time: '', reason: '', notes: '' });
                          setErrors({});
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          <div className="col-lg-8">
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white border-bottom">
                <h4 className="mb-0 text-dark">Your Appointments</h4>
              </div>
              <div className="card-body">
                <div className="btn-group mb-3" role="group">
                  {['all', 'scheduled', 'completed', 'cancelled'].map(status => (
                    <button
                      key={status}
                      type="button"
                      className={`btn btn-sm ${filterStatus === status ? 'btn-dark' : 'btn-outline-secondary'}`}
                      onClick={() => setFilterStatus(status)}
                    >
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </button>
                  ))}
                </div>

                {filteredAppointments.length > 0 ? (
                  <div className="table-responsive">
                    <table className="table table-dark table-hover">
                      <thead className="table-info">
                        <tr>
                          <th>Doctor</th>
                          <th>Specialization</th>
                          <th>Date</th>
                          <th>Time</th>
                          <th>Reason</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredAppointments.map(appointment => (
                          <tr key={appointment.id}>
                            <td className="fw-bold">{getDoctorName(appointment.doctorId)}</td>
                            <td>{getDoctorSpecialization(appointment.doctorId)}</td>
                            <td>{formatDate(appointment.date)}</td>
                            <td>{appointment.time}</td>
                            <td>{appointment.reason}</td>
                            <td>
                              <span className={`badge bg-${getStatusBadge(appointment.status)}`}>
                                {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                              </span>
                            </td>
                            <td>
                              {appointment.status === 'scheduled' && (
                                <button
                                  className="btn btn-sm btn-danger"
                                  onClick={() => handleCancelAppointment(appointment.id)}
                                >
                                  Cancel
                                </button>
                              )}
                              {appointment.status !== 'scheduled' && (
                                <span className="text-muted">N/A</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="alert alert-secondary">
                    No appointments found. Book your first appointment today!
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
