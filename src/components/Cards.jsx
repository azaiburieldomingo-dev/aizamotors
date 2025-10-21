import React from "react";
import PrimaryButton from "./PrimaryButton";


const Cards = ({ name, image, price, range, description, stock, onOrderClick }) => {
	return (
		<div className="bg-sky-800/30 rounded-xl shadow-lg w-full sm:w-80 p-6 flex flex-col items-center transform transition-transform hover:-translate-y-2 hover:shadow-2xl ring-1 ring-sky-600">
			<img src={image} alt={name} className="w-full h-48 object-cover rounded-lg mb-4" />
			<h2 className="text-2xl font-semibold mb-2 text-sky-100">{name}</h2>
			<div className="flex items-center gap-3 mb-2 w-full">
				<span className="text-sky-300 font-bold text-lg">{price}</span>
				<span className="ml-auto text-sm px-2 py-1 bg-sky-800/50 rounded-full text-sky-100">Stock: {stock}</span>
			</div>
			<p className="mb-2 text-sm text-sky-200">Range: <span className="font-semibold text-sky-100">{range}</span></p>
			<p className="text-center text-sky-200 mb-4">{description}</p>
			<div className="flex gap-3 w-full mt-4">
				<button className="flex-1 bg-sky-300 text-sky-900 font-bold px-4 py-2 rounded-full hover:bg-sky-200 transition">View Details</button>
				<PrimaryButton className="flex-1" onClick={onOrderClick}>Order</PrimaryButton>
			</div>
		</div>
	);
};

export default Cards;