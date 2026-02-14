import React, { useState } from 'react';
import { User, Users, Car, Phone, Trash2, Plus, ChevronDown, ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProfilePage() {
  const [familyMembers, setFamilyMembers] = useState([
    { id: 1, name: 'Sarah Johnson', relation: 'Spouse', age: 32 },
    { id: 2, name: 'Mike Johnson', relation: 'Son', age: 8 }
  ]);
  const [vehicles, setVehicles] = useState([
    { id: 1, type: 'Car', number: 'MH-12-AB-1234', model: 'Honda City' },
    { id: 2, type: 'Bike', number: 'MH-12-CD-5678', model: 'Royal Enfield' }
  ]);
  const [emergencyContacts, setEmergencyContacts] = useState([
    { id: 1, name: 'Dr. Amit Sharma', relation: 'Family Doctor', phone: '+91-9876543210' },
    { id: 2, name: 'Robert Johnson', relation: 'Brother', phone: '+91-9876543211' }
  ]);
  const [newMember, setNewMember] = useState({ name: '', relation: '', age: '' });
  const [newVehicle, setNewVehicle] = useState({ type: 'Car', number: '', model: '' });
  const [newContact, setNewContact] = useState({ name: '', relation: '', phone: '' });
  const [activeSection, setActiveSection] = useState('family');

  const addFamilyMember = (e) => {
    e.preventDefault();
    if (newMember.name && newMember.relation && newMember.age) {
      setFamilyMembers([...familyMembers, { ...newMember, id: Date.now() }]);
      setNewMember({ name: '', relation: '', age: '' });
    }
  };

  const addVehicle = (e) => {
    e.preventDefault();
    if (newVehicle.number && newVehicle.model) {
      setVehicles([...vehicles, { ...newVehicle, id: Date.now() }]);
      setNewVehicle({ type: 'Car', number: '', model: '' });
    }
  };

  const addEmergencyContact = (e) => {
    e.preventDefault();
    if (newContact.name && newContact.relation && newContact.phone) {
      setEmergencyContacts([...emergencyContacts, { ...newContact, id: Date.now() }]);
      setNewContact({ name: '', relation: '', phone: '' });
    }
  };

  const deleteItem = (type, id) => {
    if (type === 'family') {
      setFamilyMembers(familyMembers.filter(member => member.id !== id));
    } else if (type === 'vehicle') {
      setVehicles(vehicles.filter(vehicle => vehicle.id !== id));
    } else if (type === 'contact') {
      setEmergencyContacts(emergencyContacts.filter(contact => contact.id !== id));
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-white">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                <User className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Resident</h1>
                <p className="text-purple-100">resident@demo.com</p>
                <p className="text-sm text-purple-100">Flat: A-101 | Block A</p>
              </div>
            </div>
            <div className="bg-white/20 px-4 py-2 rounded-lg">
              <p className="text-sm">Payment Streak</p>
              <p className="text-xl font-bold">12 Months</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            <button
              onClick={() => setActiveSection('family')}
              className={`py-4 px-6 text-sm font-medium ${activeSection === 'family' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Family Members
            </button>
            <button
              onClick={() => setActiveSection('vehicles')}
              className={`py-4 px-6 text-sm font-medium ${activeSection === 'vehicles' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Vehicles
            </button>
            <button
              onClick={() => setActiveSection('emergency')}
              className={`py-4 px-6 text-sm font-medium ${activeSection === 'emergency' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Emergency Contacts
            </button>
          </nav>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Family Members Section */}
          {activeSection === 'family' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold text-gray-800">Family Members</h2>
                <button 
                  onClick={() => setActiveSection('family') === 'family' ? setActiveSection('') : setActiveSection('family')}
                  className="text-purple-600 hover:text-purple-800"
                >
                  {activeSection === 'family' ? <ChevronUp /> : <ChevronDown />}
                </button>
              </div>
              
              <div className="space-y-3 mb-6">
                {familyMembers.map((member) => (
                  <div key={member.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{member.name}</p>
                      <p className="text-sm text-gray-500">{member.relation} • {member.age} years</p>
                    </div>
                    <button 
                      onClick={() => deleteItem('family', member.id)}
                      className="text-red-500 hover:text-red-700 p-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <form onSubmit={addFamilyMember} className="space-y-4">
                <h3 className="text-md font-medium text-gray-700">Add Family Member</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="Name"
                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    value={newMember.name}
                    onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Relation"
                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    value={newMember.relation}
                    onChange={(e) => setNewMember({...newMember, relation: e.target.value})}
                    required
                  />
                  <div className="flex space-x-2">
                    <input
                      type="number"
                      placeholder="Age"
                      className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      value={newMember.age}
                      onChange={(e) => setNewMember({...newMember, age: e.target.value})}
                      required
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* Vehicles Section */}
          {activeSection === 'vehicles' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold text-gray-800">Vehicles</h2>
              </div>
              
              <div className="space-y-3 mb-6">
                {vehicles.map((vehicle) => (
                  <div key={vehicle.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{vehicle.number}</p>
                      <p className="text-sm text-gray-500">{vehicle.type} • {vehicle.model}</p>
                    </div>
                    <button 
                      onClick={() => deleteItem('vehicle', vehicle.id)}
                      className="text-red-500 hover:text-red-700 p-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <form onSubmit={addVehicle} className="space-y-4">
                <h3 className="text-md font-medium text-gray-700">Add Vehicle</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <select
                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    value={newVehicle.type}
                    onChange={(e) => setNewVehicle({...newVehicle, type: e.target.value})}
                  >
                    <option>Car</option>
                    <option>Bike</option>
                    <option>Scooter</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Registration"
                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    value={newVehicle.number}
                    onChange={(e) => setNewVehicle({...newVehicle, number: e.target.value})}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Model"
                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    value={newVehicle.model}
                    onChange={(e) => setNewVehicle({...newVehicle, model: e.target.value})}
                    required
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 flex items-center justify-center"
                  >
                    <Plus className="w-5 h-5 mr-1" /> Add
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Emergency Contacts Section */}
          {activeSection === 'emergency' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold text-gray-800">Emergency Contacts</h2>
              </div>
              
              <div className="space-y-3 mb-6">
                {emergencyContacts.map((contact) => (
                  <div key={contact.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{contact.name}</p>
                      <p className="text-sm text-gray-500">{contact.relation} • {contact.phone}</p>
                    </div>
                    <button 
                      onClick={() => deleteItem('contact', contact.id)}
                      className="text-red-500 hover:text-red-700 p-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <form onSubmit={addEmergencyContact} className="space-y-4">
                <h3 className="text-md font-medium text-gray-700">Add Emergency Contact</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <input
                    type="text"
                    placeholder="Name"
                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    value={newContact.name}
                    onChange={(e) => setNewContact({...newContact, name: e.target.value})}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Relation"
                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    value={newContact.relation}
                    onChange={(e) => setNewContact({...newContact, relation: e.target.value})}
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    value={newContact.phone}
                    onChange={(e) => setNewContact({...newContact, phone: e.target.value})}
                    required
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 flex items-center justify-center"
                  >
                    <Plus className="w-5 h-5 mr-1" /> Add
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
