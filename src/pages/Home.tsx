import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Tag, Clock, Star } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-food.jpg";

const Home = () => {
  const offers = [
    {
      id: 1,
      title: "Breakfast Combo",
      description: "2 Idly + Vada + Coffee",
      discount: "20% OFF",
      price: "₹99",
      originalPrice: "₹124",
    },
    {
      id: 2,
      title: "Dosa Special",
      description: "Any Dosa + Filter Coffee",
      discount: "15% OFF",
      price: "₹89",
      originalPrice: "₹105",
    },
    {
      id: 3,
      title: "Sweet Treat",
      description: "Buy 2 Sweets, Get 1 Free",
      discount: "BOGO",
      price: "Starting ₹60",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Delicious South Indian Food"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/30" />
        </div>
        
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl space-y-6">
            <Badge className="bg-accent text-accent-foreground">
              <Star className="h-3 w-3 mr-1" />
              Authentic South Indian Cuisine
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
              Welcome to{" "}
              <span className="bg-gradient-warm bg-clip-text text-transparent">
                time2eat
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-lg">
              Experience the authentic flavors of South India. Fresh, delicious, and made with love every single day.
            </p>
            <div className="flex gap-4">
              <Link to="/menu">
                <Button size="lg" className="bg-gradient-warm hover:opacity-90 shadow-md">
                  Order Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/menu">
                <Button size="lg" variant="outline" className="border-2">
                  View Menu
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Offers Section */}
      <section className="py-16 container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Tag className="h-6 w-6 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold">
              Today's Special Offers
            </h2>
          </div>
          <p className="text-muted-foreground text-lg">
            Limited time deals on your favorite dishes
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {offers.map((offer) => (
            <Card
              key={offer.id}
              className="p-6 hover:shadow-lg transition-all duration-300 border-2 hover:border-primary bg-offer group"
            >
              <div className="space-y-4">
                <Badge className="bg-primary text-primary-foreground">
                  {offer.discount}
                </Badge>
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {offer.title}
                </h3>
                <p className="text-muted-foreground">{offer.description}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-primary">
                    {offer.price}
                  </span>
                  {offer.originalPrice && (
                    <span className="text-sm line-through text-muted-foreground">
                      {offer.originalPrice}
                    </span>
                  )}
                </div>
                <Link to="/menu">
                  <Button className="w-full" variant="outline">
                    Order Now
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-2">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Fast Delivery</h3>
              <p className="text-muted-foreground">
                Quick service with fresh food delivered hot
              </p>
            </div>
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-2">
                <Star className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold">Quality Food</h3>
              <p className="text-muted-foreground">
                Made with premium ingredients and authentic recipes
              </p>
            </div>
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-2">
                <Tag className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Great Prices</h3>
              <p className="text-muted-foreground">
                Affordable pricing with regular special offers
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
