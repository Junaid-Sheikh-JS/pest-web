import React from 'react';
import Btn from './Btn'

function CommonPests() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center">
        <h1 className="text-6xl font-extrabold text-[var(--primary)] mb-4">Common Pests</h1>
        <p className="text-[var(--primary)] font-bold">
          At Orkin Canada, we know our pests, and you can too. Explore our pest library
          to learn how to identify and deter common pests.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        <div className="rounded-lg shadow-md p-6 text-center"
        style={{
          background:'linear-gradient(356deg, rgb(45 157 51), transparent)'
        }}>
          <img
            src="https://www.orkincanada.ca/drive/uploads/2018/08/Ant-1.jpg"
            alt="Ant"
            className="w-24 h-24 mx-auto mb-4 mix-blend-multiply"
          />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Ants</h2>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6  mix-blend-multiply text-center"
         style={{
          background:'linear-gradient(356deg, rgb(45 157 51), transparent)'
        }}>
          <img
            src="https://www.orkincanada.ca/drive/uploads/2018/08/Cockroaches-1.jpg"
            alt="Cockroach"
            className="w-24 h-24 mx-auto mb-4 mix-blend-multiply"
          />
          <h2 className="text-xl font-bold text-gray-800 mb-2   ">Cockroaches</h2>
        </div>
        <div 
        style={{
          background:'linear-gradient(356deg, #309135, transparent)'
        }}
        className="bg-white rounded-lg shadow-md p-6 text-center">
          <img
            src="https://www.orkincanada.ca/drive/uploads/2018/08/BedBug-1.jpg"
            alt="Bed Bugs"
            className="w-24 h-24  mix-blend-multiply mx-auto mb-4"
          />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Bed Bugs</h2>
        </div>
        <div
        style={{
          background:'linear-gradient(356deg, #309135, transparent)'
        }}
        className="bg-white rounded-lg shadow-md p-6 text-center">
          <img
            src="https://www.orkincanada.ca/drive/uploads/2018/08/Spiders.jpg"
            alt="Spiders"
            className="w-24 h-24  mix-blend-multiply mx-auto mb-4"
          />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Spiders</h2>
        </div>
        <div 
        style={{
          background:'linear-gradient(356deg, rgb(45 157 51), transparent)'
        }}
        className="bg-white rounded-lg shadow-md p-6 text-center">
          <img
            src="https://www.orkincanada.ca/drive/uploads/2018/08/Cockroaches-1.jpg"
            alt="Termites"
            className="w-24 h-24 mx-auto mb-4 mix-blend-multiply"
          />
          <h2 className="text-xl font-bold text-gray-800 mb-2 ">Termites</h2>
        </div>
        <div
        style={{
          background:'linear-gradient(356deg, rgb(45 157 51), transparent)'
        }}
        className="bg-white rounded-lg shadow-md p-6 text-center">
          <img
            src="https://www.orkincanada.ca/drive/uploads/2018/08/Rodents.jpg"
            alt="Wasps"
            className="w-24 h-24  mix-blend-multiply mx-auto mb-4"
          />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Rodents</h2>
        </div>
      </div>
      <center className='mt-11'>
        <Btn val="View All Pests" />
        {/* <button
          className="px-5 py-3 my-6 font-bold text-xl text-center rounded-3xl bg-[var(--danger-text)] text-[var(--primary-bg)] hover:bg-[var(--hover-danger-text)]" >
          View All Pests
        </button> */}
      </center>
    </div>
  );
}

export default CommonPests;