
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

function Dashboard() {

  // Get logged-in user's role
  const role = sessionStorage.getItem('role')
  const isAdmin = role === 'ADMIN'

  const navigate = useNavigate()

  // Employee list
  const [employees, setEmployees] = useState([])

  // Employee form
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    salary: ''
  })

  // Edit employee ID
  const [editingId, setEditingId] = useState(null)

  // Department search
  const [department, setDepartment] = useState('')

  // Messages and loading
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('info')
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  // Load employees when dashboard opens
  useEffect(() => {
    fetchEmployees()
  }, [])

  // Common message handler
  const showMessage = (msg, type = 'info') => {
    setMessage(msg)
    setMessageType(type)
  }

  // Handle API errors
  const handleError = (error, fallbackMessage) => {

    const status = error.response?.status
    const data = error.response?.data

    if (status === 401) {

      sessionStorage.removeItem('token')
      sessionStorage.removeItem('role')

      navigate('/login')

      return
    }

    if (status === 403) {
      showMessage(
        'Access denied! You do not have permission.',
        'danger'
      )
      return
    }

    if (status === 400) {
      showMessage(
        typeof data === 'string'
          ? data
          : data?.message || 'Invalid request. Please check your input.',
        'warning'
      )
      return
    }

    if (status === 404) {
      showMessage('Requested employee was not found.', 'warning')
      return
    }

    showMessage(
      typeof data === 'string'
        ? data
        : data?.message || fallbackMessage,
      'danger'
    )
  }

  // GET all employees
  const fetchEmployees = async () => {

    try {

      setLoading(true)

      const response = await api.get('/api/employees')

      setEmployees(response.data)
      setMessage('')

    } catch (error) {

      handleError(error, 'Unable to load employees')

    } finally {

      setLoading(false)

    }
  }

  // Handle form input changes
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })

  }

  // Reset form
  const resetForm = () => {

    setFormData({
      name: '',
      email: '',
      department: '',
      salary: ''
    })

    setEditingId(null)

  }

  // ADD or UPDATE employee
  const handleSubmit = async (e) => {

    e.preventDefault()

    if (!isAdmin) {
      showMessage('Only ADMIN can manage employees.', 'danger')
      return
    }

    setMessage('')

    const employee = {
      ...formData,
      salary: Number(formData.salary)
    }

    try {

      setSaving(true)

      if (editingId === null) {

        // POST API - Add employee
        await api.post('/api/employees', employee)

        showMessage('Employee added successfully!', 'success')

      } else {

        // PUT API - Update employee
        await api.put(
          `/api/employees/${editingId}`,
          employee
        )

        showMessage('Employee updated successfully!', 'success')

      }

      resetForm()

      await fetchEmployees()

    } catch (error) {

      handleError(error, 'Unable to save employee')

    } finally {

      setSaving(false)

    }
  }

  // Edit employee
  const handleEdit = (employee) => {

    if (!isAdmin) return

    setEditingId(employee.id)

    setFormData({
      name: employee.name,
      email: employee.email,
      department: employee.department,
      salary: employee.salary
    })

    setMessage('')

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })

  }

  // DELETE employee
  const handleDelete = async (id) => {

    if (!isAdmin) return

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this employee?'
    )

    if (!confirmDelete) return

    try {

      await api.delete(`/api/employees/${id}`)

      showMessage('Employee deleted successfully!', 'success')

      await fetchEmployees()

    } catch (error) {

      handleError(error, 'Unable to delete employee')

    }
  }

  // Search by department
  const handleSearch = async (e) => {

    e.preventDefault()

    setMessage('')

    if (!department.trim()) {
      await fetchEmployees()
      return
    }

    try {

      setLoading(true)

      const response = await api.get(
        `/api/employees/department/${encodeURIComponent(
          department.trim()
        )}`
      )

      setEmployees(response.data)

      showMessage(
        `${response.data.length} employee(s) found.`,
        'success'
      )

    } catch (error) {

      handleError(error, 'Department search failed')

    } finally {

      setLoading(false)

    }
  }

  // Reset department search
  const handleResetSearch = () => {

    setDepartment('')

    fetchEmployees()

  }

  // Logout
  const handleLogout = () => {

    sessionStorage.removeItem('token')
    sessionStorage.removeItem('role')

    navigate('/login')

  }

  return (

    <div className="container mt-4 mb-5">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>

          <h2>Employee Management System</h2>

          <span className="badge bg-primary">
            {isAdmin ? 'ADMIN' : 'USER'}
          </span>

        </div>

        <button
          className="btn btn-danger"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

      {/* Message */}
      {message && (

        <div className={`alert alert-${messageType}`}>
          {message}
        </div>

      )}

      {/* Employee Form - ADMIN only */}
      {isAdmin && (

        <div className="card shadow p-4 mb-4">

          <h4 className="mb-3">
            {editingId === null
              ? 'Add Employee'
              : 'Update Employee'}
          </h4>

          <form onSubmit={handleSubmit}>

            <div className="row">

              <div className="col-md-6 mb-3">

                <label className="form-label">Name</label>

                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Enter employee name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label">Email</label>

                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label">Department</label>

                <input
                  type="text"
                  name="department"
                  className="form-control"
                  placeholder="Enter department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label">Salary</label>

                <input
                  type="number"
                  name="salary"
                  className="form-control"
                  placeholder="Enter salary"
                  min="0"
                  step="0.01"
                  value={formData.salary}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>

            <button
              type="submit"
              className="btn btn-primary me-2"
              disabled={saving}
            >

              {saving
                ? 'Please wait...'
                : editingId === null
                  ? 'Add Employee'
                  : 'Update Employee'}

            </button>

            {editingId !== null && (

              <button
                type="button"
                className="btn btn-secondary"
                onClick={resetForm}
              >
                Cancel
              </button>

            )}

          </form>

        </div>

      )}

      {/* Search */}
      <div className="card shadow p-3 mb-4">

        <h5>Search Employees by Department</h5>

        <form
          onSubmit={handleSearch}
          className="d-flex gap-2"
        >

          <input
            type="text"
            className="form-control"
            placeholder="Enter department, e.g. IT"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          />

          <button
            type="submit"
            className="btn btn-success"
          >
            Search
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleResetSearch}
          >
            Reset
          </button>

        </form>

      </div>

      {/* Employee Table */}
      <div className="card shadow p-3">

        <div className="d-flex justify-content-between align-items-center mb-3">

          <h4 className="mb-0">Employee List</h4>

          <button
            className="btn btn-outline-primary btn-sm"
            onClick={fetchEmployees}
          >
            Refresh
          </button>

        </div>

        {loading ? (

          <p className="text-center">Loading employees...</p>

        ) : (

          <div className="table-responsive">

            <table className="table table-bordered table-hover align-middle">

              <thead className="table-dark">

                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Salary</th>

                  {isAdmin && <th>Actions</th>}

                </tr>

              </thead>

              <tbody>

                {employees.length === 0 ? (

                  <tr>

                    <td
                      colSpan={isAdmin ? 6 : 5}
                      className="text-center"
                    >
                      No employees found
                    </td>

                  </tr>

                ) : (

                  employees.map((employee) => (

                    <tr key={employee.id}>

                      <td>{employee.id}</td>

                      <td>{employee.name}</td>

                      <td>{employee.email}</td>

                      <td>{employee.department}</td>

                      <td>
                        ₹{Number(employee.salary).toLocaleString('en-IN')}
                      </td>

                      {/* ADMIN actions only */}
                      {isAdmin && (

                        <td>

                          <button
                            className="btn btn-warning btn-sm me-2 mb-1"
                            onClick={() => handleEdit(employee)}
                          >
                            Edit
                          </button>

                          <button
                            className="btn btn-danger btn-sm mb-1"
                            onClick={() => handleDelete(employee.id)}
                          >
                            Delete
                          </button>

                        </td>

                      )}

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>

  )

}

export default Dashboard
