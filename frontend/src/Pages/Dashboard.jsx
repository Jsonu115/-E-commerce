import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../Components/Layout'

function Dashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('profile')
  const [orders, setOrders] = useState([])
  const [profileData, setProfileData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    address: ''
  })
  const [settings, setSettings] = useState({
    newsletter: true,
    notifications: false,
    theme: 'light'
  })

  // Fetch user profile on component mount
  useEffect(() => {
    fetchUserProfile()
    if (activeTab === 'orders') {
      fetchOrders()
    }
  }, [activeTab])

  const fetchUserProfile = async () => {
    try {
      const token = localStorage.getItem("token")
      if (!token) {
        navigate('/account')
        return
      }

      const response = await fetch("http://localhost:5050/api/user/profile", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Failed to fetch profile')
      }

      const data = await response.json()
      if (data.success && data.user) {
        setUser(data.user)
        setProfileData({
          first_name: data.user.first_name || '',
          last_name: data.user.last_name || '',
          email: data.user.email || '',
          phone: data.user.phone || '',
          address: data.user.address || ''
        })
      } else {
        throw new Error('Failed to fetch user data')
      }
    } catch (error) {
      console.error("Profile fetch error:", error)
      localStorage.removeItem("token")
      navigate('/account')
    } finally {
      setLoading(false)
    }
  }

  // Fetch orders from API
  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch("http://localhost:5050/api/orders", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          setOrders(data.orders || [])
        }
      }
    } catch (error) {
      console.error("Orders fetch error:", error)
    }
  }

  // Handle profile update
  const handleProfileUpdate = async (e) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem("token")
      const response = await fetch("http://localhost:5050/api/user/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(profileData)
      })

      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          alert('Profile updated successfully!')
          setUser(data.user)
        }
      }
    } catch (error) {
      console.error("Profile update error:", error)
      alert('Error updating profile')
    }
  }

  // Handle settings update
  const handleSettingsUpdate = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch("http://localhost:5050/api/user/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(settings)
      })

      if (response.ok) {
        alert('Settings updated successfully!')
      }
    } catch (error) {
      console.error("Settings update error:", error)
      alert('Error updating settings')
    }
  }

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("token")
    navigate('/account')
  }

  if (loading) {
    return (
      <Layout>
        <section className="inner_page_head">
          <div className="container_fuild">
            <div className="row">
              <div className="col-md-12">
                <div className="full text-center">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="mt-3">Loading dashboard...</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    )
  }

  return (
    <Layout>
      <section className="inner_page_head">
        <div className="container_fuild">
          <div className="row">
            <div className="col-md-12">
              <div className="full">
                <div className="d-flex justify-content-between align-items-center">
                  <h3>Dashboard</h3>
                  <button
                    onClick={handleLogout}
                    className="btn"
                    style={{
                      backgroundColor: '#b6141fff',
                      borderColor: '#000000ff',
                      color: 'white'
                    }}
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Content */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-3">
              {/* Sidebar Navigation */}
              <div className="card">
                <div className="card-body">
                  <nav className="nav flex-column">
                    <button
                      className={`nav-link btn text-start ${activeTab === 'profile' ? 'active btn-primary text-white' : ''}`}
                      onClick={() => setActiveTab('profile')}
                    >
                      📝 Profile
                    </button>
                    <button
                      className={`nav-link btn text-start ${activeTab === 'orders' ? 'active btn-primary text-white' : ''}`}
                      onClick={() => setActiveTab('orders')}
                    >
                      📦 Orders
                    </button>
                    <button
                      className={`nav-link btn text-start ${activeTab === 'settings' ? 'active btn-primary text-white' : ''}`}
                      onClick={() => setActiveTab('settings')}
                    >
                      ⚙️ Settings
                    </button>
                  </nav>
                </div>
              </div>
            </div>

            <div className="col-md-9">
              {/* Tab Content */}
              <div className="card">
                <div className="card-body">

                  {/* Profile Tab */}
                  {activeTab === 'profile' && (
                    <div>
                      <h4>Profile Information</h4>
                      <form onSubmit={handleProfileUpdate}>
                        <div className="row">
                          <div className="col-md-6 mb-3">
                            <label className="form-label">First Name</label>
                            <input
                              type="text"
                              className="form-control"
                              value={profileData.first_name}
                              onChange={(e) => setProfileData({ ...profileData, first_name: e.target.value })}
                            />
                          </div>
                          <div className="col-md-6 mb-3">
                            <label className="form-label">Last Name</label>
                            <input
                              type="text"
                              className="form-control"
                              value={profileData.last_name}
                              onChange={(e) => setProfileData({ ...profileData, last_name: e.target.value })}
                            />
                          </div>
                        </div>
                        <div className="mb-3">
                          <label className="form-label">Email</label>
                          <input
                            type="email"
                            className="form-control"
                            value={profileData.email}
                            onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                          />
                        </div>
                        <div className="mb-3">
                          <label className="form-label">Phone</label>
                          <input
                            type="text"
                            className="form-control"
                            value={profileData.phone}
                            onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                          />
                        </div>
                        <div className="mb-3">
                          <label className="form-label">Address</label>
                          <textarea
                            className="form-control"
                            rows="3"
                            value={profileData.address}
                            onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                          ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary">
                          Update Profile
                        </button>
                      </form>
                    </div>
                  )}

                  {/* Orders Tab */}
                  {activeTab === 'orders' && (
                    <div>
                      <h4>Your Orders</h4>
                      {orders.length === 0 ? (
                        <div className="text-center py-4">
                          <p>No orders found</p>
                          <button className="btn btn-primary" onClick={() => navigate('/products')}>
                            Start Shopping
                          </button>
                        </div>
                      ) : (
                        <div className="table-responsive">
                          <table className="table table-striped">
                            <thead>
                              <tr>
                                <th>Order ID</th>
                                <th>Date</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Action</th>
                              </tr>
                            </thead>
                            <tbody>
                              {orders.map(order => (
                                <tr key={order._id}>
                                  <td>#{order.orderId}</td>
                                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                                  <td>₹{order.totalAmount}</td>
                                  <td>
                                    <span className={`badge ${order.status === 'delivered' ? 'bg-success' :
                                        order.status === 'shipped' ? 'bg-warning' :
                                          'bg-secondary'
                                      }`}>
                                      {order.status}
                                    </span>
                                  </td>
                                  <td>
                                    <button className="btn btn-sm btn-outline-primary">
                                      View Details
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Settings Tab */}
                  {activeTab === 'settings' && (
                    <div>
                      <h4>Account Settings</h4>
                      <div className="mb-3">
                        <div className="form-check form-switch">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            checked={settings.newsletter}
                            onChange={(e) => setSettings({ ...settings, newsletter: e.target.checked })}
                          />
                          <label className="form-check-label">
                            Subscribe to newsletter
                          </label>
                        </div>
                      </div>
                      <div className="mb-3">
                        <div className="form-check form-switch">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            checked={settings.notifications}
                            onChange={(e) => setSettings({ ...settings, notifications: e.target.checked })}
                          />
                          <label className="form-check-label">
                            Push notifications
                          </label>
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Theme</label>
                        <select
                          className="form-select"
                          value={settings.theme}
                          onChange={(e) => setSettings({ ...settings, theme: e.target.value })}
                        >
                          <option value="light">Light</option>
                          <option value="dark">Dark</option>
                          <option value="auto">Auto</option>
                        </select>
                      </div>
                      <button onClick={handleSettingsUpdate} className="btn btn-primary">
                        Save Settings
                      </button>
                    </div>
                  )}

                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}

export default Dashboard