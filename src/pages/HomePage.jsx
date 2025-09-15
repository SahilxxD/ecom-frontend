import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Filters from "../components/Filters";
import ProductList from "../components/ProductList";
import Footer from "../components/Footer";
import React,{useState} from "react";


const HomePage = () => {
    const [selectedCategories, setSelectedCategories] = useState([]);
      const [debouncedPrice, setDebouncedPrice] = useState();
      const [selectedSort, setSelectedSort] = useState(); // State for sorting
      const [searchQuery, setSearchQuery] = useState(); // State for sorting
    return (
        <>
            <Navbar setSearchQuery={setSearchQuery} />
            <Hero />
            <div className="container mx-auto px-4 py-8 flex flex-col lg:flex-row space-y-8 lg:space-y-0 lg:space-x-8" id="products">
                <Filters 
                    selectedCategories={selectedCategories} 
                    setSelectedCategories={setSelectedCategories}
                    debouncedPrice={debouncedPrice} 
                    setDebouncedPrice={setDebouncedPrice}
                    selectedSort={selectedSort} 
                    setSelectedSort={setSelectedSort} 
                />
                <ProductList 
                    selectedCategories={selectedCategories} 
                    debouncedPrice={debouncedPrice} 
                    selectedSort={selectedSort} 
                    searchQuery={searchQuery} 
                />
            </div>
            <Footer />
        </>
    );
}

export default HomePage;
