import { useState } from "react";
import {
  Info,
  Map,
  Image,
  DollarSign,
  FileText,
  Shield,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import "./TourCreation.css";

export default function TourCreation() {
  const [activeStep, setActiveStep] = useState("basic");
  const [openDay, setOpenDay] = useState(null);
  const [itineraryDays, setItineraryDays] = useState([
    { id: 1, title: "Day 1: Arrival" },
    { id: 2, title: "Day 2: Sightseeing" },
    { id: 3, title: "Day 3: Departure" },
  ]);

  const steps = [
    { id: "basic", label: "Basic Info", icon: Info },
    { id: "itinerary", label: "Itinerary", icon: Map },
    { id: "media", label: "Media", icon: Image },
    { id: "pricing", label: "Pricing", icon: DollarSign },
    { id: "details", label: "Details", icon: FileText },
    { id: "policies", label: "Policies", icon: Shield },
  ];

  const currentIndex = steps.findIndex((s) => s.id === activeStep);
  const progress = ((currentIndex + 1) / steps.length) * 100 + "%";

  const toggleDay = (id) => {
    setOpenDay(openDay === id ? null : id);
  };

  const addNewDay = () => {
    const newId = itineraryDays.length + 1;
    setItineraryDays([
      ...itineraryDays,
      { id: newId, title: `Day ${newId}: New Activity` },
    ]);
  };

  const renderStepContent = () => {
    switch (activeStep) {
      case "basic":
        return (
          <div className="form-container">
            <h3 className="mb-4 font-bold text-lg">Basic Information</h3>
            <div className="grid-2">
              <div>
                <div className="form-group">
                  <label>Trip Title *</label>
                  <input type="text" placeholder="Enter trip title" />
                </div>
                <div className="form-group">
                  <label>Trip Overview *</label>
                  <textarea rows="3" placeholder="Brief overview"></textarea>
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label>Destination *</label>
                    <select>
                      <option>Select destination</option>
                    </select>
                  </div>
                  <div className="form-group radio-group">
                    <label>Destination Type *</label>
                    <label>
                      <input type="radio" name="destType" /> Domestic
                    </label>
                    <label>
                      <input type="radio" name="destType" /> International
                    </label>
                  </div>
                </div>

                <div className="category-list">
                  <div className="form-group radio-group">
                    <h5>Location</h5>
                    <label>Pickup Location *</label>
                    <select className="w-100">
                      <option></option>
                    </select>
                    <div className="form-group my-4">
                      <label>Days*</label>
                      <input type="text" placeholder="Enter trip days" />
                    </div>
                    <div className="form-group my-4">
                      <label>Drop Location</label>
                      <select>
                        <option></option>
                      </select>
                    </div>
                    <div className="form-group my-4">
                      <label>Nights</label>
                      <input type="number" />
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="form-group category-list">
                  <label>Categories *</label>
                  {[
                    "Honeymoon",
                    "Family",
                    "Friends",
                    "Group Packages",
                    "Solo Trips",
                    "All-Girls Trips",
                    "All-Boys Trips",
                    "Volunteer Trips",
                  ].map((cat) => (
                    <label key={cat}>
                      <input type="radio" name="category" /> {cat}
                    </label>
                  ))}
                </div>
                <div className="form-group category-list">
                  <label>Trip Theme *</label>
                  {[
                    "Adventure",
                    "Nature",
                    "Religious",
                    "Wildlife",
                    "Water Activities",
                  ].map((cat) => (
                    <label key={cat}>
                      <input type="radio" name="Trip Theme" /> {cat}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case "itinerary":
        return (
          <div className="form-container">
            <h3 className="mb-4 font-bold text-lg">Trip Itinerary</h3>
            {itineraryDays.map((day) => (
              <div
                key={day.id}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  marginBottom: "12px",
                  overflow: "hidden",
                }}
              >
                {/* Accordion Header */}
                <div
                  style={{
                    background: "#f8f9fa",
                    padding: "12px 16px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    cursor: "pointer",
                  }}
                  onClick={() => toggleDay(day.id)}
                >
                  <span className="font-medium">{day.title}</span>
                  {openDay === day.id ? (
                    <ChevronUp size={18} />
                  ) : (
                    <ChevronDown size={18} />
                  )}
                </div>

                {/* Accordion Content */}
                {openDay === day.id && (
                  <div style={{ padding: "16px", background: "#fff" }}>
                    <div className="form-group">
                      <label>Day Title *</label>
                      <input type="text" defaultValue={day.title} />
                    </div>

                    <div className="form-group">
                      <label>Description</label>
                      <textarea
                        rows="3"
                        placeholder="Trip Description"
                      ></textarea>
                    </div>

                    <div className="form-group">
                      <label>Day Image (Optional)</label>
                      <input type="file" />
                    </div>

                    <div className="form-group">
                      <label>Select Activities</label>
                      <select>
                        <option>Select activity</option>
                        <option>City Tour</option>
                        <option>Beach Visit</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Hotel Name *</label>
                      <input type="text" placeholder="Hotel Name" />
                    </div>

                    <div className="form-group">
                      <label>Meal Plan</label>
                      <div style={{ display: "flex", gap: "12px" }}>
                        <label>
                          <input type="checkbox" /> Breakfast
                        </label>
                        <label>
                          <input type="checkbox" /> Lunch
                        </label>
                        <label>
                          <input type="checkbox" /> Dinner
                        </label>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            <button
              onClick={addNewDay}
              style={{
                marginTop: "12px",
                padding: "8px 16px",
                background: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              + Add Another Day
            </button>
          </div>
        );

      case "media":
        return (
          <div className="form-container">
            <div className="media-header">
              <h3>Media Assets</h3>
              <p>Upload images and videos for your trip package</p>
            </div>
            <div style={{ display: "flex", justifyContent: "space-around" }}>
              <div className="media-section">
                <div className="section-title">
                  📷 Hero Image / Thumbnail <span className="required">*</span>
                </div>
                <div
                  className="upload-area"
                  onClick={() => document.getElementById("heroImage")?.click()}
                >
                  <div className="upload-icon">📷</div>
                  <div className="upload-text">
                    <h4>Upload Hero Image</h4>
                    <p>Drag and drop or click to browse</p>
                  </div>

                  <input
                    type="file"
                    id="heroImage"
                    className="file-input"
                    accept="image/*"
                  />
                </div>
                <div className="file-restrictions">
                  • Use high quality JPG, PNG or WebP format
                  <br />
                  • Recommended size: 1200x800 pixels
                  <br />
                  • Maximum file size: 5MB
                  <br />• This will be the main image that represents your trip
                  package
                </div>
              </div>
              <div className="media-section">
                <div className="section-title">
                  📷 Hero Image / Thumbnail <span className="required">*</span>
                </div>
                <div
                  className="upload-area"
                  onClick={() => document.getElementById("heroImage")?.click()}
                >
                  <div className="upload-icon">📷</div>
                  <div className="upload-text">
                    <h4>Image Gallery </h4>
                    <p>Add multiple images</p>
                  </div>

                  <input
                    type="file"
                    id="heroImage"
                    className="file-input"
                    accept="image/*"
                  />
                </div>
                <div className="file-restrictions">
                  Gallery best practices: • Upload 5-10 high-quality images
                  <br />
                  • Show different attractions and activities
                  <br />
                  • Include both landscape and close-up shots
                  <br />
                  • Maintain consistent quality and style
                  <br />• Recommended size: 1200x800px minimum
                </div>
              </div>
            </div>
          </div>
        );

      case "pricing":
        return (
          <div className="form-container ">
            <h5>Pricing Modal</h5>
            <div style={{ display: "flex", justifyContent: "space-around" }}>
              <div style={{ width: "500px", border: "1px solid black" }}>
                <input type="radio" />
                <label>Fixed Departure</label>
              </div>
              <div style={{ width: "500px", border: "1px solid black" }}>
                <input type="radio" />
                <label>Customised Trip</label>
              </div>
            </div>
            <label>Available slots</label>
            <br />
            <input type="date" />
            <br />
            <label>Price packages</label>
            <br />
            <input type="date" />
          </div>
        );

      case "details":
        return (
          <div className="form-container details">
            <div
              style={{
                display: "flex",
                justifyContent: "space-around",
                margin: "20px",
              }}
            >
              <div
                style={{ border: "1px solid black", width: "800px" }}
                className="form-container"
              >
                <h3>Trip Highlight</h3>
                <label>Add Trip Highlight</label>
                <div
                  style={{ display: "flex", justifyContent: "space-around" }}
                >
                  <input type="text" placeholder="TajMahal" />
                  <button>+</button>
                </div>
              </div>

              <div
                style={{ border: "1px solid black", width: "800px" }}
                className="form-container"
              >
                <h3>Inclusions</h3>
                <label>Add Inclusions</label>
                <div
                  style={{ display: "flex", justifyContent: "space-around" }}
                >
                  <input type="text" placeholder="4 Nights" />
                  <button>+</button>
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-around",
                margin: "20px",
              }}
            >
              <div
                style={{ border: "1px solid black", width: "800px" }}
                className="form-container"
              >
                <h3>Exclusions</h3>
                <label>Add Exclusions</label>
                <div
                  style={{ display: "flex", justifyContent: "space-around" }}
                >
                  <input type="text" placeholder="Personal expenses" />
                  <button>+</button>
                </div>
              </div>

              <div
                style={{ border: "1px solid black", width: "800px" }}
                className="form-container"
              >
                <h3>FAQ (Optional)</h3>

                <div
                  style={{ display: "flex", justifyContent: "space-around" }}
                >
                  <input type="textarea" />
                  <button>Add FAQ</button>
                </div>
              </div>
            </div>
          </div>
        );

      case "policies":
        return (
          <div className="form-container">
            <h5>Terms and Conditions</h5>

            <div className="form-group">
              <label>Terms and Conditions Content</label>
              <textarea
                rows="3"
                placeholder="Enter terms and conditions"
                required
              ></textarea>
              <button type="button">Load Terms</button>
            </div>

            <div className="form-group">
              <label>Privacy Policy Content</label>
              <textarea
                rows="3"
                placeholder="Enter privacy policy"
                required
              ></textarea>
              <button type="button">Load Policy</button>
            </div>

            <div className="form-group">
              <label>Payment Content</label>
              <textarea
                rows="3"
                placeholder="Enter payment details"
                required
              ></textarea>
              <button type="button">Load Payment</button>
            </div>
            <div className="form-group">
              <label>Custom Policy</label>
              <textarea rows="3" placeholder="Enter payment details"></textarea>
              <button type="button">Add new Policy</button>
            </div>
          </div>
        );

      default:
        return <div>Step Not Found</div>;
    }
  };

  return (
    <div className="tour-container">
      <div className="tour-header">
        <h2>Add New Trip</h2>
        <p>Create a comprehensive travel package</p>
      </div>

      <div className="progress-bar">
        <div className="progress-bar-fill" style={{ width: progress }}></div>
      </div>

      {/* Stepper */}
      <div className="stepper">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const active = index <= currentIndex;
          return (
            <button
              key={step.id}
              onClick={() => setActiveStep(step.id)}
              className="step-button"
            >
              <div
                className={`step-circle ${
                  active ? "step-active" : "step-inactive"
                }`}
              >
                <Icon />
              </div>
              <span
                className={`step-label ${
                  active ? "step-label-active" : "step-label-inactive"
                }`}
              >
                {step.label}
              </span>
            </button>
          );
        })}
      </div>

      {renderStepContent()}

      {/* Footer buttons */}
      <div
        style={{
          marginTop: "24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ color: "#6b7280", fontSize: "14px" }}>
          {currentIndex + 1}/{steps.length} sections complete
        </span>
        <div style={{ display: "flex", gap: "8px" }}>
          <button className="button button-secondary">Save Draft</button>
          <button className="button button-secondary">Preview</button>
          <button className="button button-green">Publish Trip</button>
        </div>
      </div>
    </div>
  );
}
