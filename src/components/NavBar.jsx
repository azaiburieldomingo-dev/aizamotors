import React from "react";

const NavBar = () => {
	return (
		<nav className="flex justify-between items-center px-8 py-6 bg-transparent w-full">
			<div className="text-3xl font-bold tracking-wide text-sky-300">Domingo Cars</div>
							<ul className="flex gap-8 text-lg">
								<li><a href="/" className="hover:text-sky-300 transition">Home</a></li>
								<li><a href="/listing" className="hover:text-sky-300 transition">Listing</a></li>
								<li><a href="#about" className="hover:text-sky-300 transition">About</a></li>
								<li><a href="#contact" className="hover:text-sky-300 transition">Contact</a></li>
							</ul>
		</nav>
	);
};

export default NavBar;