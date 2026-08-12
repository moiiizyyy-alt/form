import './App.css';

function App() {
  const countries = [
    "United States", "Afghanistan", "Albania", "Algeria", "American Samoa", "Andorra", "Angola", "Anguilla",
    "Antarctica", "Antigua and Barbuda", "Argentina", "Armenia", "Aruba", "Australia", "Austria", "Azerbaijan",
    "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bermuda",
    "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso",
    "Burundi", "Cambodia", "Cameroon", "Canada", "Cape Verde", "Cayman Islands", "Central African Republic",
    "Chad", "Chile", "China", "Colombia", "Comoros", "Congo", "Costa Rica", "Croatia", "Cuba", "Cyprus",
    "Czech Republic", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "Ecuador", "Egypt",
    "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Ethiopia", "Fiji", "Finland", "France",
    "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guyana",
    "Haiti", "Honduras", "Hong Kong", "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland",
    "Israel", "Italy", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kuwait", "Kyrgyzstan", "Laos",
    "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Lithuania", "Luxembourg", "Madagascar", "Malawi",
    "Malaysia", "Maldives", "Mali", "Malta", "Mexico", "Moldova", "Monaco", "Mongolia", "Montenegro",
    "Morocco", "Mozambique", "Myanmar", "Namibia", "Nepal", "Netherlands", "New Zealand", "Nicaragua",
    "Niger", "Nigeria", "North Korea", "Norway", "Oman", "Pakistan", "Palestine", "Panama", "Papua New Guinea",
    "Paraguay", "Peru", "Philippines", "Poland", "Portugal", "Qatar", "Romania", "Russia", "Rwanda",
    "Saudi Arabia", "Senegal", "Serbia", "Singapore", "Slovakia", "Slovenia", "Somalia", "South Africa",
    "South Korea", "Spain", "Sri Lanka", "Sudan", "Sweden", "Switzerland", "Syria", "Taiwan", "Tajikistan",
    "Tanzania", "Thailand", "Tunisia", "Turkey", "Turkmenistan", "Uganda", "Ukraine", "United Arab Emirates",
    "United Kingdom", "Uruguay", "Uzbekistan", "Vatican City", "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe", "Other"
  ];

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) => currentYear - i);

  return (
    <div className="page-wrapper">
      <div className="form-container">
        <form className="admissions-form">
         
          <div className="form-header">
            <h1 className="form-title">College Admissions Form</h1>
            <p className="form-subtitle">Enter your admission information below</p>
          </div>

          <div className="divider"></div>

        
          <div className="form-group">
            <label className="main-label">Name</label>
            <div className="name-row">
              <div className="input-subgroup flex-1">
                <input type="text" className="form-control" name="firstName" id="firstName" />
                <label htmlFor="firstName" className="sub-label">First Name</label>
              </div>
              <div className="input-subgroup flex-1">
                <input type="text" className="form-control" name="middleName" id="middleName" />
                <label htmlFor="middleName" className="sub-label">Middle Initial</label>
              </div>
              <div className="input-subgroup flex-1">
                <input type="text" className="form-control" name="lastName" id="lastName" />
                <label htmlFor="lastName" className="sub-label">Last Name</label>
              </div>
            </div>
          </div>

         
          <div className="form-group">
            <label className="main-label">Birth Date</label>
            <div className="birthdate-row">
              <div className="input-subgroup flex-1">
                <select className="form-control" name="birthMonth" id="birthMonth" defaultValue="">
                  <option value="" disabled>Please select a month</option>
                  {months.map((m, idx) => (
                    <option key={idx} value={m}>{m}</option>
                  ))}
                </select>
                <label htmlFor="birthMonth" className="sub-label">Month</label>
              </div>

              <div className="input-subgroup flex-1">
                <select className="form-control" name="birthDay" id="birthDay" defaultValue="">
                  <option value="" disabled>Please select a day</option>
                  {days.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
                <label htmlFor="birthDay" className="sub-label">Day</label>
              </div>

              <div className="input-subgroup flex-1">
                <select className="form-control" name="birthYear" id="birthYear" defaultValue="">
                  <option value="" disabled>Please select a year</option>
                  {years.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
                <label htmlFor="birthYear" className="sub-label">Year</label>
              </div>
            </div>
          </div>

          
          <div className="grid-2-col">
            <div className="form-group">
              <label className="main-label">Gender</label>
              <div className="radio-group">
                <label className="radio-item">
                  <input type="radio" name="gender" value="Male" />
                  <span className="radio-custom"></span>
                  <span className="radio-text">Male</span>
                </label>
                <label className="radio-item">
                  <input type="radio" name="gender" value="Female" />
                  <span className="radio-custom"></span>
                  <span className="radio-text">Female</span>
                </label>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="citizenship" className="main-label">Of which country are you a citizen?</label>
              <select className="form-control" name="citizenship" id="citizenship" defaultValue="">
                <option value="" disabled>Please Select</option>
                {countries.map((c, i) => (
                  <option key={i} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          
          <div className="grid-2-col">
            <div className="form-group">
              <label htmlFor="phone" className="main-label">Phone</label>
              <div className="input-subgroup">
                <input
                  type="tel"
                  className="form-control"
                  name="phone"
                  id="phone"
                  placeholder="(000) 000-0000"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email" className="main-label">E-mail Address</label>
              <div className="input-subgroup">
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  id="email"
                  placeholder="ex: myname@example.com"
                />
                <label htmlFor="email" className="sub-label">example@example.com</label>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="main-label">Mailing Address</label>
            <div className="address-block">
              <div className="input-subgroup full-width">
                <input type="text" className="form-control" name="addressLine1" id="addressLine1" />
                <label htmlFor="addressLine1" className="sub-label">Street Address</label>
              </div>

              <div className="input-subgroup full-width">
                <input type="text" className="form-control" name="addressLine2" id="addressLine2" />
                <label htmlFor="addressLine2" className="sub-label">Street Address Line 2</label>
              </div>

              <div className="grid-2-col inner-grid">
                <div className="input-subgroup">
                  <input type="text" className="form-control" name="city" id="city" />
                  <label htmlFor="city" className="sub-label">City</label>
                </div>
                <div className="input-subgroup">
                  <input type="text" className="form-control" name="state" id="state" />
                  <label htmlFor="state" className="sub-label">State / Province</label>
                </div>
              </div>

              <div className="input-subgroup full-width">
                <input type="text" className="form-control" name="postalCode" id="postalCode" />
                <label htmlFor="postalCode" className="sub-label">Postal / Zip Code</label>
              </div>
            </div>
          </div>

          
          <div className="grid-2-col">
            <div className="form-group">
              <label className="main-label">Emergency Contact</label>
              <div className="name-row">
                <div className="input-subgroup flex-1">
                  <input type="text" className="form-control" name="emergencyFirst" id="emergencyFirst" />
                  <label htmlFor="emergencyFirst" className="sub-label">First Name</label>
                </div>
                <div className="input-subgroup flex-1">
                  <input type="text" className="form-control" name="emergencyLast" id="emergencyLast" />
                  <label htmlFor="emergencyLast" className="sub-label">Last Name</label>
                </div>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="relationship" className="main-label">Relationship</label>
              <div className="input-subgroup">
                <input type="text" className="form-control" name="relationship" id="relationship" />
              </div>
            </div>
          </div>

         
          <div className="grid-2-col">
            <div className="form-group">
              <label htmlFor="emergencyEmail" className="main-label">Email</label>
              <div className="input-subgroup">
                <input type="email" className="form-control" name="emergencyEmail" id="emergencyEmail" />
                <label htmlFor="emergencyEmail" className="sub-label">example@example.com</label>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="emergencyPhone" className="main-label">Phone Number</label>
              <div className="input-subgroup">
                <input
                  type="tel"
                  className="form-control"
                  name="emergencyPhone"
                  id="emergencyPhone"
                  placeholder="(000) 000-0000"
                />
                <label htmlFor="emergencyPhone" className="sub-label">Please enter a valid phone number.</label>
              </div>
            </div>
          </div>

         
          <div className="form-group">
            <label className="main-label">Do you speak any languages other than English?</label>
            <div className="radio-group">
              <label className="radio-item">
                <input type="radio" name="otherLanguages" value="Yes" />
                <span className="radio-custom"></span>
                <span className="radio-text">Yes</span>
              </label>
              <label className="radio-item">
                <input type="radio" name="otherLanguages" value="No" defaultChecked />
                <span className="radio-custom"></span>
                <span className="radio-text">No</span>
              </label>
            </div>
          </div>

          {/* <div className="form-group">
            <label htmlFor="languageList" className="main-label">Please list them</label>
            <textarea
              className="form-control textarea-control"
              name="languageList"
              id="languageList"
              rows={4}
            ></textarea>
          </div> */}

        
          {/* <div className="section-header">
            <h2 className="section-title">Education</h2>
          </div>

          <div className="grid-2-col">
            <div className="form-group">
              <label htmlFor="highSchool" className="main-label">High School or Equivalent Name</label>
              <div className="input-subgroup">
                <input type="text" className="form-control" name="highSchool" id="highSchool" />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="graduationDate" className="main-label">Graduation Date</label>
              <div className="input-subgroup date-input-wrapper">
                <input
                  type="date"
                  className="form-control"
                  name="graduationDate"
                  id="graduationDate"
                  placeholder="MM-DD-YYYY"
                />
                <label htmlFor="graduationDate" className="sub-label">Date</label>
              </div>
            </div>
          </div>

     
          <div className="form-group">
            <label className="main-label">School Address</label>
            <div className="address-block">
              <div className="grid-2-col inner-grid">
                <div className="input-subgroup">
                  <input type="text" className="form-control" name="schoolCity" id="schoolCity" />
                  <label htmlFor="schoolCity" className="sub-label">City</label>
                </div>
                <div className="input-subgroup">
                  <input type="text" className="form-control" name="schoolState" id="schoolState" />
                  <label htmlFor="schoolState" className="sub-label">State / Province</label>
                </div>
              </div>

              <div className="input-subgroup full-width">
                <select className="form-control" name="schoolCountry" id="schoolCountry" defaultValue="">
                  <option value="" disabled>Please Select</option>
                  {countries.map((c, i) => (
                    <option key={i} value={c}>{c}</option>
                  ))}
                </select>
                <label htmlFor="schoolCountry" className="sub-label">Country</label>
              </div>
            </div>
          </div>

         
          <div className="section-header">
            <h2 className="section-title">Application Fee</h2>
            <p className="section-subtitle">Payment is due 3 days prior to the start of the class</p>
          </div>

          <div className="form-group">
            <label className="main-label">Payment Method:</label>
            <div className="checkbox-group">
              <label className="checkbox-item">
                <input type="checkbox" name="paymentMethod" value="Credit Card" />
                <span className="checkbox-custom"></span>
                <span className="checkbox-text">Credit Card</span>
              </label>
              <label className="checkbox-item">
                <input type="checkbox" name="paymentMethod" value="Mail a Check" />
                <span className="checkbox-custom"></span>
                <span className="checkbox-text">Mail a Check</span>
              </label>
              <label className="checkbox-item">
                <input type="checkbox" name="paymentMethod" value="In-person at school" />
                <span className="checkbox-custom"></span>
                <span className="checkbox-text">In-person at school</span>
              </label>
            </div>
          </div> */}

   <hr className='hr'/>

          <div className="form-actions">
            <button type="submit" className="submit-btn">
              Next
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;
