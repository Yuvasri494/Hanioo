import React from 'react'
import "./Home.css"
import enrolled from "../image/home/enrolled.png"
import app from"../image/home/app.png"
import hanioo from"../image/home/Hanioo.png"
import global from"../image/home/global.png"
import group2 from"../image/home/coreimg.png"
import find from"../image/home/find.png"
import manage from"../image/home/manage.png"
import transalate from"../image/home/transalate.png"
import iphone from"../image/home/iPhone 16.png"
import rocket from "../image/home/Rocket (2) 1.png"
import blog1 from"../image/home/blog1.png"
import blog2 from"../image/home/blog2.png"
import blog3 from"../image/home/blog3.png"
import subscribe  from"../image/home/subscribe.png"
import dashboard  from"../image/home/dashboard.png"
import phone1 from "../image/home/phone1.png"
import phone2 from "../image/home/phone2.png"
import phone3 from "../image/home/phone3.png"



export default function Home() {
  return (
    <div className="container">
    <div className="body">
      <br/>
    <h1 className="h1">Connecting People Through<br/>the<span class="spanh1"> Power of Language</span></h1>
    <h6 className="h6">Hanioo is a smart app that bridges the gap between interpreters and customers. Find experts for any language, or become an interpreter<br/> and start helping others communicate globally.</h6>
    <h6 className="lanch">Launching Soon on</h6>
    <img className="playstore" src={app} alt="" width={205} height={50} /><br/>
    <img className="enrolled" src={enrolled} alt="" width={100} height={50} />
    <h6 className="h6enrol">1000+ Peoples are Enrolled</h6>
    <img className="img" src={hanioo} width={700}  />
    <img className="globalimg" src={global} width={200} height={200}/>

    {/*about*/}

    <h1 className="h1about">About Hanioo</h1>
    <p className="haniopara">Hanioo is built with one goal to make language no longer a barrier. Our platform connects customers<br/> with professional interpreters in just a few clicks, making global conversations effortless.</p>
    <p className="haniopara2">At Hanioo, we believe every conversation deserves understanding, no matter the language.</p>
               {/*core vallue*/}
    <h1 class="h1core">Our Core Values</h1>
    <div className='corecontent'>
      <number className="corenum1">1</number> 
    <h4 className="h4">Global Reach</h4>
    <p>We connect users across borders through trusted language experts.</p>
    <hr/>
    <number className="corenum">2</number> 
    <h4 className="h4">Smart Matching</h4>
    <p>Our system helps customers find the right interpreter based on skills and expertise.</p>
    <hr/>
    <number className="corenum">3</number> 
    <h4 className="h4">Empowering Linguists</h4>
    <p>Anyone who knows multiple languages can become an interpreter and grow their career.</p>
    </div>
       <div className="imgcore">
        <img className="core" src={group2} width={400} height={450}/>
      </div>

      {/*how it works*/}

  <section className="steps-section">
  <div className="howitworks">
    <h1>How It Works</h1>
    <p className="phtw">Get started in three simple steps</p>

    <div className="steps-grid">
      <div className="step-card">
        <span className="s1">Step 1</span>
        <h4>Sign Up</h4>
        <p>Create your account as customer <br/>or interpreter.</p>
        <img src={manage} width={350} />
      </div>

      <div className="step-card">
        <span className="s1">Step 2</span>
        <h4>Connect</h4>
        <p>Find or offer interpretation <br/>services instantly.</p>
        <img src={find} width={350} />
      </div>

      <div className="step-card">
        <span className="s1">Step 3</span>
        <h4>Communicate</h4>
        <p>Enjoy seamless multilingual <br/>interaction.</p>
        <img src={transalate} width={300} />
      </div>
    </div>
  </div>
</section>
{/*features section*/}
<section className="features-section">
  <h2>Powerful Features</h2>
  <p className="features-subtitle">
    Everything you need to make Haniio your go-to platform for seamless interpretation services
  </p>

  <div className="features-grid">

    <div className="feature-card">
      <div className="feature-icon"><i class="fa-solid fa-magnifying-glass"></i></div>
      <h4>Real-Time Interpreter Match</h4>
      <p>Find expert interpreters instantly based on your language needs.</p>

      <ul className="feature-list">
        <li>AI-powered matching algorithm</li>
        <li>Filter by language, expertise, and availability</li>
        <li>Instant booking confirmation</li>
      </ul>
    </div>

    <div className="feature-card">
      <div className="feature-icon"><i class="fa-solid fa-headphones"></i></div>
      <h4>24/7 Support</h4>
      <p>Get help whenever you need it, day or night.</p>

      <ul className="feature-list">
        <li>Instant help through in-app chat or email</li>
        <li>Multilingual customer service team</li>
        <li>Fast response and issue resolution</li>
      </ul>
    </div>

    <div className="feature-card">
      <div className="feature-icon"><i class="fa-solid fa-lock"></i></div>
      <h4>Secure Login & Profiles</h4>
      <p>Protect your data with verified profiles and encryption.</p>

      <ul className="feature-list">
        <li>End-to-end encryption</li>
        <li>Verified interpreter profiles</li>
        <li>Secure payment processing</li>
      </ul>
    </div>

    <div className="feature-card">
      <div className="feature-icon"><i class="fa-solid fa-globe"></i></div>
      <h4>Online & Offline Interpretation</h4>
      <p>Flexible interpretation services to match your needs.</p>

      <ul className="feature-list">
        <li>Online video and audio interpretation</li>
        <li>Offline interpreter booking option</li>
        <li>Verified language experts</li>
      </ul>
    </div>

    <div className="feature-card">
      <div className="feature-icon"><i class="fa-solid fa-video"></i></div>
      <h4>Live Demo Before Booking</h4>
      <p>Experience the service before you decide.</p>

      <ul className="feature-list">
        <li>In-app video demo call</li>
        <li>Choose confidently</li>
        <li>Seamless and secure connection</li>
      </ul>
    </div>

    <div className="feature-card">
      <div className="feature-icon"><i class="fa-solid fa-user-plus"></i></div>
      <h4>Easy Enrollment</h4>
      <p>Simple onboarding process to start offering services.</p>

      <ul className="feature-list">
        <li>Quick registration process</li>
        <li>Profile verification within 24 hours</li>
        <li>Start accepting bookings immediately</li>
      </ul>
    </div>

  </div>
</section>

{/*launch soon*/}
<section className='Launching-grid'>
  <div className="launching-soon">
    <h1>Hanioo App <br />Launching Soon <span><img src={rocket} width={55} /></span> </h1>
<p>Your language, your connection, all in one powerful app.Join thousands
 <br/>
    of early users and be part of the communication revolution.</p>
  
<span className="join">Join Wishlist</span>
<br/>
<div class="trustimg">
  <img src={enrolled} width={130} />
</div>

<p>Trusted by 1000+ <br/>Users in beta</p>
  </div>
<div className="launch-soon">
<img src={iphone} width={550} />
</div>
</section>
<section className="blog">
  <div className="blog-contanier">
     <span className="blog-badge">Latest from Our Blog</span>
      <h2 className="blog-title">Insights & Updates</h2>
      <p className="blog-subtitle">
          Stay informed with our latest articles on interpretation services and language technology
        </p>
        <div className="blog-grid">
          <div className="blog-card">
             <img src={blog3} width={400} alt="blog" />
             <h3>Integer Maecenas Eget<br/>
               Viverra</h3>
              <div className="blog-meta">
              <img src={subscribe} width={250} /> 
              </div>
              <p>
              In today's fast-paced global world, communication is no  <br/>  longer limited by borders but language differences can still<br/>
               slow down...
            </p>
             <a href="/">Read More</a>
          </div>
           <div className="blog-card">
            <img src={blog2} width={400} alt="blog" />
            <h3>Integer Maecenas Eget<br/>
              Viverra</h3>

            <div className="blog-meta">
            <img src={subscribe} width={250} /> 
            </div>

            <p>
              In today's fast-paced global world, communication is no <br/>longer limited by borders but language differences can still<br/>
              slow down...
            </p>

            <a href="/">Read More</a>
          </div>
           <div className="blog-card">
            <img src={blog1} width={400} alt="blog" />
            <h3>Integer Maecenas Eget<br/>
               Viverra</h3>

            <div className="blog-meta">
             <img src={subscribe} width={250} /> 
            </div>

            <p>
              In today's fast-paced global world, communication is no<br/> longer limited by borders but language differences can still <br/>
              slow down...
            </p>

            <a href="/">Read More</a>
          </div>
     </div>
        </div>
</section>
<section className='smart-admin'>
  <br/>
  <h1>Smart Admin Dashboard</h1>
  <p>A centralized system to manage interpreters, users, and platform activity.</p>
      <div className="admin-grid">
      <div className="admin-card">
        <span className="one"> 01</span>
        <h4 className='h4'>User Management</h4>
        <p className='para1'>Control and verify <br/>interpreters, customers, and <br/>platform members.</p>
        <span className="three"> 03</span>
        <h4 className='h4'>Performance Analytics</h4>
        <p  className='para1'>Track live data, session metrics, <br/>and platform performance.</p>
        
      </div>

      <div className="admin-card">
        <img src={dashboard} width={550} />
      </div>

      <div className="admin-card">
       <span className="two"> 02</span>
        <h4>Interpreter Approvals</h4>
        <p className='para2'>Review applications, <br/>certifications, and onboard <br/>new interpreters.</p>
        <span className="four"> 04</span>
        <h4>Security Settings</h4>
        <p className='para2'>Manage permissions, data privacy, <br/>and system security protocols.</p>
      </div>
    </div>
</section>


<section className="experience-hanioo">
  <div className="hanioo-grid">

    {/* LEFT SIDE */}
    <div className="hanioo-left">
      <img className="hanioo-rocket" src={rocket} width={105} />
      <p className='launchpara'>Launching Soon</p>

      <h1>
        Be the First to <br />
        <span>Experience Hanioo</span>
      </h1>

      <p  className='waitpara'>
        Join our wishlist and get early access when we launch on Android and iOS
      </p>
       <img className="en-img" src={enrolled} width={100} />
       <p >1000+ Peoples waiting</p>
    </div>

    {/* RIGHT SIDE */}
    <div className="hanioo-right">

       <img className="hanioo-globe" src={global} width={450} />

      <div className="wishlist-card">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Email Address" />
        <button>Join Wishlist</button>
        <p>No spam, only launch updates and exclusive access.</p>
        
      </div>
    </div>

  </div>
</section>
<section className="proto-wrapper">
      <div className="proto-card">

        <h2 className="proto-title">
          Experience the Hanioo Prototype
        </h2>

        <p className="proto-desc">
          Get a first look at how Hanioo connects interpreters and customers in a
          seamless, user-friendly interface. Explore how bookings, demo calls,
          and profile management work all in one place.
        </p>

        <div className="proto-actions">
          <button className="proto-btn-outline">Try Live Demo</button>
          <button className="proto-btn-fill">View Full Prototype</button>
        </div>

        <div className="proto-mobiles">
          <img src={phone1} alt="App screen 1" />
          <img src={phone2} alt="App screen 2" />
          <img src={phone3} alt="App screen 3" />
        </div>

      </div>
    </section>


      
    </div>
    </div>
  )
}

