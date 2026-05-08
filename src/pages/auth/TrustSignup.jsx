import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import '../../styles/pages/TrustSignup.css';

function TrustSignup() {
    const navigate = useNavigate();
    // State to store form data
    const [formData, setFormData] = useState({
        trustName: '',
        trustAddress: '',
        username: '',
        licenseNumber: '',
        email: '',
        mobile: '',
        city: '',
        pincode: '',
        password: '',
        confirmPassword: '',
        trustPhoto: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [previewPhoto, setPreviewPhoto] = useState(null);

    // Handle input changes
    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [id]: value
        }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setPreviewPhoto(URL.createObjectURL(file));
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, trustPhoto: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        localStorage.clear();
        
        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match!");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch('https://bridge-of-hope-backend-r53q.vercel.app/api/trust/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    trust_name: formData.trustName,
                    trust_address: formData.trustAddress,
                    mobile_number: formData.mobile,
                    email_id: formData.email,
                    password: formData.password,
                    username: formData.username,
                    city: formData.city,
                    pincode: formData.pincode,
                    license_number: formData.licenseNumber,
                    trust_photo: formData.trustPhoto
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Registration failed');
            }

            // Save for login bypass
            localStorage.setItem('tempTrustId', data.id);
            alert('Trust Registered Successfully! (Admin approval bypassed for testing)');
            navigate('/login');
        } catch (err) {
            setError(err.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="trust-signup-page">
            <div className="form-container">
                <div className="top-headings">
                    <h3>Trust Registration</h3>
                    <p>Join Bridge of Hope and start accepting donations</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    {error && <div style={{ color: 'red', marginBottom: '10px', textAlign: 'center' }}>{error}</div>}
                    <div className="form-grid">
                        <div>
                            <label>Trust Name</label>
                            <input
                                type="text"
                                id="trustName"
                                placeholder="Enter trust name"
                                value={formData.trustName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label>Trust Address</label>
                            <input
                                type="text"
                                id="trustAddress"
                                placeholder="Enter trust address"
                                value={formData.trustAddress}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label>Username</label>
                            <input
                                type="text"
                                id="username"
                                placeholder="Enter username"
                                value={formData.username}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label>License Number</label>
                            <input
                                type="text"
                                id="licenseNumber"
                                placeholder="Enter license number"
                                value={formData.licenseNumber}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label>Trust Image</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
                                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#eee', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    {previewPhoto ? <img src={previewPhoto} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <span style={{ fontSize: '20px', color: '#999' }}>📷</span>}
                                </div>
                                <input type="file" accept="image/*" onChange={handleFileChange} required />
                            </div>
                        </div>

                        <div>
                            <label>Email</label>
                            <input
                                type="email"
                                id="email"
                                placeholder="Enter email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label>Create Password</label>
                            <input
                                type="password"
                                id="password"
                                placeholder="Enter password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label>Confirm Password</label>
                            <input
                                type="password"
                                id="confirmPassword"
                                placeholder="Confirm password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label>Mobile Number</label>
                            <input
                                type="tel"
                                id="mobile"
                                placeholder="Enter Mobile Number"
                                value={formData.mobile}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label>City</label>
                            <input
                                type="text"
                                id="city"
                                placeholder="Enter city"
                                value={formData.city}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label>Pincode</label>
                            <input
                                type="text"
                                id="pincode"
                                placeholder="Enter Pincode"
                                value={formData.pincode}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="buttons">
                        <button type="submit" disabled={loading}>
                            {loading ? 'Registering...' : 'Complete Registration'}
                        </button>
                    </div>

                    <p className="auth-links">
                        Already have an account? <NavLink to="/login">Login</NavLink>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default TrustSignup;
