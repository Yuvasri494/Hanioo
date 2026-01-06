import React from 'react'
import "./Header.css"
import globe from "../image/home/global.png"

export default function Header() {
  return (
   <div>
        <header>
			<ul>
				<li><a href="#" alt="registerbutton"><i class="fa-regular fa-envelope"></i> salesteam@honeytranslation.com</a></li>
				<li><a href="#" alt="logonbutton"><i class="fa-solid fa-phone-volume"></i> 91 729 900 5577</a></li>
			</ul>
			
			<h5>
			<i class="fa-solid fa-location-dot"></i> Chennai,Tamil Nadu, 600 001 <a href="mailto:engsahaly@gmail.com?subject=Hello!"></a>
			</h5>

		</header>
		
		<nav>
			<button>
				apply now
			</button>
				<button class="contactbtn">
				contact
			</button>
			<ul>
        
        <li ><a href="#" alt="homepage">Home</a></li>	
				<li><a href="#" alt="homepage">About US</a></li>	
				<li><a href="#" alt="homepage">Features </a></li>	
				<li><a href="#" alt="homepage">How it works </a></li>	
        <li><a href="#" alt="homepage">Blog</a></li>	
			</ul>
			
			<h1 class="h1header">
			<img src={globe} alt="" width={30} />  Hanioo
			</h1>
		</nav>
    </div>

  )
}
