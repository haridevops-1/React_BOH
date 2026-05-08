import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import '../../styles/pages/CreateDonation.css';

function CreateDonation() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    food: '',
    category: 'Veg',
    qty: '',
    address: '',
    landmark: '',
    city: '',
    pincode: '',
    time: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    const requiredFields = ['name', 'mobile', 'food', 'qty', 'address', 'city', 'pincode', 'time'];
    for (const field of requiredFields) {
      if (!formData[field]) {
        alert('Please fill in all required fields');
        return;
      }
    }

    // Quantity must be a positive number
    if (parseInt(formData.qty) <= 0) {
      alert('Quantity must be greater than 0');
      return;
    }

    // Mobile must be 10 digits
    if (!/^\d{10}$/.test(formData.mobile)) {
      alert('Mobile number must be 10 digits');
      return;
    }

    // Pincode must be 6 digits
    if (!/^\d{6}$/.test(formData.pincode)) {
      alert('Pincode must be 6 digits');
      return;
    }

    try {
      // API call using dynamic IDs from URL and localStorage
      const params = new URLSearchParams(window.location.search);
      const trustId = params.get('trust_id') || localStorage.getItem('lastSelectedTrustId') || '1';
      const donorId = localStorage.getItem('userId') || '1';
      const token = localStorage.getItem('authToken');

      const response = await fetch(`https://bridge-of-hope-backend-r53q.vercel.app/api/donor/new_donation?trust_id=${trustId}&donor_id=${donorId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          name: formData.name,
          mobile_number: formData.mobile,
          food_name: formData.food,
          category: formData.category,
          approx_quantity: formData.qty,
          address: formData.address,
          area_landmark: formData.landmark || "N/A",
          city: formData.city,
          pincode: formData.pincode,
          scheduled_time: formData.time
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.message || "Failed to create donation");
      }

      alert('Donation request created successfully!');
      navigate('/donor/dashboard');
    } catch (error) {
      console.error('Error creating donation:', error);
      alert(`Error: ${error.message}. Please try again.`);
    }
  };

  return (
    <div className="create-donation-page">
      <div className="container">
        
        <div className="form-header-premium">
           <h2>Create Food Donation</h2>
           <p>Provide the details below to notify the selected trust about your contribution.</p>
        </div>

        <div className="donation-card-v2">
          <form onSubmit={handleSubmit} className="donation-form-v2">

            {/* Section 1: Contact Person */}
            <div className="form-section">
              <h3>Contact Person</h3>
              <div className="form-row-2">
                <div className="field-group">
                  <label>Name</label>
                  <input type="text" id="name" placeholder="Your full name" onChange={handleChange} required />
                </div>
                <div className="field-group">
                  <label>Mobile Number</label>
                  <input type="tel" id="mobile" placeholder="+91" onChange={handleChange} required />
                </div>
              </div>
            </div>

            {/* Section 2: Food Details */}
            <div className="form-section">
              <h3>Food Details</h3>
              <div className="form-row-3">
                <div className="field-group">
                  <label>Food Type</label>
                  <input type="text" id="food" placeholder="e.g. Sambar Rice, Bread" onChange={handleChange} required />
                </div>
                <div className="field-group">
                  <label>Veg / Non-veg</label>
                  <select id="category" onChange={handleChange} required>
                    <option value="Veg">Pure veg</option>
                    <option value="Non-Veg">Non-veg</option>
                  </select>
                </div>
                <div className="field-group">
                  <label>Quantity (people)</label>
                  <input type="number" id="qty" placeholder="e.g. 50" onChange={handleChange} required />
                </div>
              </div>
            </div>

            {/* Section 3: Pickup Location */}
            <div className="form-section">
              <h3>Pickup Location</h3>
              <div className="form-row-2">
                <div className="field-group">
                  <label>Street Address</label>
                  <input type="text" id="address" placeholder="House/Flat No, Street Name" onChange={handleChange} required />
                </div>
                <div className="field-group">
                  <label>Area / Landmark</label>
                  <input type="text" id="landmark" placeholder="Nearby Landmark" onChange={handleChange} />
                </div>
              </div>
              <div className="form-row-2">
                <div className="field-group">
                  <label>City</label>
                  <input type="text" id="city" placeholder="e.g. Chennai" onChange={handleChange} required />
                </div>
                <div className="field-group">
                  <label>Pincode</label>
                  <input type="text" id="pincode" placeholder="6000xx" onChange={handleChange} required />
                </div>
              </div>
            </div>

            {/* Section 4: Additional Info */}
            <div className="form-section">
              <h3>Additional Info</h3>
              <div className="field-group full-width">
                <label>Preferred Pickup Time</label>
                <input type="datetime-local" id="time" onChange={handleChange} required />
              </div>
              <div className="field-group full-width">
                <label>Notes</label>
                <textarea id="notes" placeholder="Mention allergens, spice level, or packing instructions..." onChange={handleChange}></textarea>
              </div>
            </div>

            <div className="form-footer">
              <button type="button" className="cancel-btn" onClick={() => navigate('/find-trusts')}>Cancel</button>
              <button type="submit" className="donate-now-btn">Donate Now</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateDonation;
