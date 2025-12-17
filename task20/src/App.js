import React from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import BookingForm from './components/BookingForm/BookingForm';
import RoomList from './components/RoomList/RoomList';
import Amenities from './components/Amenities/Amenities';
import SpecialOffers from './components/SpecialOffers/SpecialOffers';
import Services from './components/Services/Services';
import Testimonials from './components/Testimonials/Testimonials';
import Gallery from './components/Gallery/Gallery';
import LocationMap from './components/LocationMap/LocationMap';
import WeatherWidget from './components/WeatherWidget/WeatherWidget';
import NewsletterSignup from './components/NewsletterSignup/NewsletterSignup';
import VirtualTour from './components/VirtualTour/VirtualTour';
import DiningRestaurants from './components/DiningRestaurants/DiningRestaurants';
import EventsConferences from './components/EventsConferences/EventsConferences';
import SpaWellness from './components/SpaWellness/SpaWellness';
import LoyaltyProgram from './components/LoyaltyProgram/LoyaltyProgram';
import LocalAttractions from './components/LocalAttractions/LocalAttractions';
import Sustainability from './components/Sustainability/Sustainability';
import Accessibility from './components/Accessibility/Accessibility';
import BusinessTravelers from './components/BusinessTravelers/BusinessTravelers';
import FamilyKids from './components/FamilyKids/FamilyKids';
import PetFriendly from './components/PetFriendly/PetFriendly';
import Transportation from './components/Transportation/Transportation';
import RealTimeUpdates from './components/RealTimeUpdates/RealTimeUpdates';
import PaymentSecurity from './components/PaymentSecurity/PaymentSecurity';
import AugmentedReality from './components/AugmentedReality/AugmentedReality';
import SmartRoom from './components/SmartRoom/SmartRoom';
import CulinaryExperience from './components/CulinaryExperience/CulinaryExperience';
import WellnessRetreat from './components/WellnessRetreat/WellnessRetreat';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      
      <div className="container">
        <div className="booking-section">
          <BookingForm />
          <WeatherWidget />
        </div>
      </div>
      
      <RoomList />
      <SpecialOffers />
      <Amenities />
      <Services />
      <Testimonials />
      <VirtualTour />
      <DiningRestaurants />
      <SpaWellness />
      <EventsConferences />
      <FamilyKids />
      <PetFriendly />
      <Gallery />
      <LocalAttractions />
      <LocationMap />
      <LoyaltyProgram />
      <Sustainability />
      <Accessibility />
      <BusinessTravelers />
      <Transportation />
      <RealTimeUpdates />
      <PaymentSecurity />
      <AugmentedReality />
      <SmartRoom />
      <CulinaryExperience />
      <WellnessRetreat />
      <NewsletterSignup />
      <Footer />
    </div>
  );
}

export default App;