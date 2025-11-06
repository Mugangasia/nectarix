
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from '@/contexts/CartContext';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Check, CreditCard, Phone, Mail, Info } from 'lucide-react';

// Form schema
const checkoutSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  company: z.string().optional(),
  address: z.string().min(5, "Please enter your full address"),
  apartment: z.string().optional(),
  city: z.string().min(2, "Please enter your city"),
  postalCode: z.string().optional(),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  deliveryMethod: z.enum(["ship", "pickup"]),
  shippingMethod: z.enum(["free", "nextDay", "sameDay"]),
  paymentMethod: z.enum(["paystack", "mpesa"]),
  billingAddressSame: z.boolean().default(true),
  tipAmount: z.enum(["10", "15", "20", "none", "custom"]).default("none"),
  customTipAmount: z.number().optional(),
  emailOffers: z.boolean().default(false),
  textOffers: z.boolean().default(false),
  saveInfo: z.boolean().default(false),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

const Checkout = () => {
  const { cartItems, getCartTotal, closeCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();
  
  const form = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      company: "",
      address: "",
      apartment: "",
      city: "",
      postalCode: "",
      phone: "",
      deliveryMethod: "ship",
      shippingMethod: "free",
      paymentMethod: "paystack",
      billingAddressSame: true,
      tipAmount: "none",
      emailOffers: false,
      textOffers: false,
      saveInfo: false,
    }
  });
  
  const deliveryMethod = form.watch("deliveryMethod");
  const shippingMethod = form.watch("shippingMethod");
  const paymentMethod = form.watch("paymentMethod");
  const tipAmount = form.watch("tipAmount");
  
  const getShippingCost = () => {
    switch(shippingMethod) {
      case "free": return 0;
      case "nextDay": return 250;
      case "sameDay": return 350;
      default: return 0;
    }
  };
  
  const subtotal = getCartTotal();
  
  const calculateTip = () => {
    if (tipAmount === "none") return 0;
    if (tipAmount === "custom" && form.watch("customTipAmount")) {
      return form.watch("customTipAmount");
    }
    const percentage = tipAmount === "10" ? 0.1 : tipAmount === "15" ? 0.15 : 0.2;
    return subtotal * percentage;
  };
  
  const shippingCost = getShippingCost();
  const total = subtotal + shippingCost + calculateTip();
  const taxAmount = total * 0.11; // Assuming 11% tax rate as per the example
  
  const handleCheckout = async (data: CheckoutFormData) => {
    if (cartItems.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    
    setIsProcessing(true);
    
    try {
      // Generate a unique order number
      const orderNumber = `WOW-${Date.now().toString().slice(-6)}`;
      
      // Simulate order processing delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Display success message
      toast.success("Order placed successfully!");
      
      // Navigate to success page
      navigate('/checkout-success', { 
        state: { 
          orderNumber, 
          customerName: `${data.firstName} ${data.lastName}` 
        } 
      });
      
      // Close the cart
      closeCart();
      
    } catch (error) {
      console.error("Checkout error:", error);
      toast.error("There was a problem processing your order. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };
  
  if (cartItems.length === 0) {
    return (
      <div className="container max-w-4xl mx-auto py-20 px-4">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-8">Your Cart is Empty</h1>
          <p className="mb-8">Add some products to your cart before checking out.</p>
          <Button 
            onClick={() => navigate('/')}
            className="bg-nextarix-orange hover:bg-nextarix-orange/90"
          >
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="container max-w-6xl mx-auto py-8 px-4">
      <div className="sr-only">
        <a href="#content" className="focus:not-sr-only focus:p-4 focus:block focus:bg-blue-500 focus:text-white">Skip to content</a>
      </div>
      
      <h1 className="text-3xl font-bold mb-6">WOW Beverages Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleCheckout)} className="space-y-8">
              {/* Contact Information */}
              <div className="border-b pb-6">
                <div className="flex justify-between items-baseline mb-4">
                  <h2 className="text-xl font-semibold">Contact</h2>
                  <p className="text-sm text-gray-600">
                    <button type="button" className="text-blue-600 hover:underline">
                      Log in
                    </button>
                  </p>
                </div>
                
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Input placeholder="email@example.com" className="pl-10" {...field} />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="flex items-center mt-4 space-x-2">
                  <input
                    type="checkbox"
                    id="emailOffers"
                    className="h-4 w-4 border-gray-300 rounded text-blue-600"
                    {...form.register("emailOffers")}
                  />
                  <label htmlFor="emailOffers" className="text-sm text-gray-600">Email me with news and offers</label>
                </div>
              </div>
              
              {/* Delivery Method */}
              <div className="border-b pb-6">
                <h2 className="text-xl font-semibold mb-4">Delivery</h2>
                <p className="text-sm text-gray-600 mb-4">Choose a delivery method</p>
                
                <div className="grid grid-cols-2 gap-4">
                  <div
                    className={`border rounded-md p-4 cursor-pointer ${deliveryMethod === "ship" ? "border-blue-500 bg-blue-50" : ""}`}
                    onClick={() => form.setValue("deliveryMethod", "ship")}
                  >
                    <div className="flex justify-between">
                      <span className="font-medium">Ship</span>
                      {deliveryMethod === "ship" && <Check className="h-5 w-5 text-blue-500" />}
                    </div>
                  </div>
                  
                  <div
                    className={`border rounded-md p-4 cursor-pointer ${deliveryMethod === "pickup" ? "border-blue-500 bg-blue-50" : ""}`}
                    onClick={() => form.setValue("deliveryMethod", "pickup")}
                  >
                    <div className="flex justify-between">
                      <span className="font-medium">Pickup in store</span>
                      {deliveryMethod === "pickup" && <Check className="h-5 w-5 text-blue-500" />}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Shipping Address */}
              {deliveryMethod === "ship" && (
                <div className="border-b pb-6 space-y-4">
                  <div>
                    <span className="block font-medium">Kenya</span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>First name</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Last name</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Company (optional)</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Address</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="apartment"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Apartment, suite, etc. (optional)</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="city"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>City</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="postalCode"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Postal code (optional)</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            <Input placeholder="+254 712 345 678" className="pl-10" {...field} />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="saveInfo"
                        className="h-4 w-4 border-gray-300 rounded text-blue-600"
                        {...form.register("saveInfo")}
                      />
                      <label htmlFor="saveInfo" className="text-sm text-gray-600">Save this information for next time</label>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="textOffers"
                        className="h-4 w-4 border-gray-300 rounded text-blue-600"
                        {...form.register("textOffers")}
                      />
                      <label htmlFor="textOffers" className="text-sm text-gray-600">Text me with news and offers</label>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Shipping Method */}
              {deliveryMethod === "ship" && (
                <div className="border-b pb-6">
                  <h2 className="text-xl font-semibold mb-4">Shipping method</h2>
                  <p className="text-sm text-gray-600 mb-4">Choose a shipping method</p>
                  
                  <div className="space-y-4">
                    <div
                      className={`border rounded-md p-4 cursor-pointer ${shippingMethod === "free" ? "border-blue-500 bg-blue-50" : ""}`}
                      onClick={() => form.setValue("shippingMethod", "free")}
                    >
                      <div className="flex justify-between">
                        <div>
                          <span className="font-medium block">Free Delivery - Nairobi Same Day (Orders before 5.30pm)</span>
                        </div>
                        <div className="text-right">
                          <span className="font-medium">Free</span>
                          {shippingMethod === "free" && <Check className="h-5 w-5 text-blue-500 ml-auto mt-1" />}
                        </div>
                      </div>
                    </div>
                    
                    <div
                      className={`border rounded-md p-4 cursor-pointer ${shippingMethod === "nextDay" ? "border-blue-500 bg-blue-50" : ""}`}
                      onClick={() => form.setValue("shippingMethod", "nextDay")}
                    >
                      <div className="flex justify-between">
                        <div>
                          <span className="font-medium block">Next Day Nairobi - Delivery will be between 10am - 6pm</span>
                        </div>
                        <div className="text-right">
                          <span className="font-medium">Ksh 250.00</span>
                          {shippingMethod === "nextDay" && <Check className="h-5 w-5 text-blue-500 ml-auto mt-1" />}
                        </div>
                      </div>
                    </div>
                    
                    <div
                      className={`border rounded-md p-4 cursor-pointer ${shippingMethod === "sameDay" ? "border-blue-500 bg-blue-50" : ""}`}
                      onClick={() => form.setValue("shippingMethod", "sameDay")}
                    >
                      <div className="flex justify-between">
                        <div>
                          <span className="font-medium block">Same Day Nairobi - Order between 10am - 5.30pm</span>
                        </div>
                        <div className="text-right">
                          <span className="font-medium">Ksh 350.00</span>
                          {shippingMethod === "sameDay" && <Check className="h-5 w-5 text-blue-500 ml-auto mt-1" />}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Payment Method */}
              <div className="border-b pb-6">
                <h2 className="text-xl font-semibold mb-2">Payment</h2>
                <p className="text-sm text-gray-600 mb-4 flex items-center">
                  <Info className="h-4 w-4 mr-1" />
                  All transactions are secure and encrypted.
                </p>
                
                <div className="space-y-4">
                  <div
                    className={`border rounded-md p-4 cursor-pointer ${paymentMethod === "paystack" ? "border-blue-500 bg-blue-50" : ""}`}
                    onClick={() => form.setValue("paymentMethod", "paystack")}
                  >
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">Paystack</span>
                      {paymentMethod === "paystack" && <Check className="h-5 w-5 text-blue-500" />}
                    </div>
                    <div className="text-sm text-gray-600 mb-2">
                      <span className="font-medium">mastervisampesa</span>
                    </div>
                    <p className="text-sm text-gray-600">After clicking "Pay now", you will be redirected to Paystack to complete your purchase securely.</p>
                  </div>
                  
                  <div
                    className={`border rounded-md p-4 cursor-pointer ${paymentMethod === "mpesa" ? "border-blue-500 bg-blue-50" : ""}`}
                    onClick={() => form.setValue("paymentMethod", "mpesa")}
                  >
                    <div className="flex justify-between">
                      <span className="font-medium">PAYMENT ON DELIVERY | MPESA TILL NO 8254728</span>
                      {paymentMethod === "mpesa" && <Check className="h-5 w-5 text-blue-500" />}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Billing Address */}
              <div className="border-b pb-6">
                <h2 className="text-xl font-semibold mb-4">Billing address</h2>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="billingAddressSame"
                      className="h-4 w-4 border-gray-300 text-blue-600"
                      checked={form.watch("billingAddressSame")}
                      onChange={() => form.setValue("billingAddressSame", true)}
                    />
                    <label htmlFor="billingAddressSame" className="text-sm">Same as shipping address</label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="billingAddressDifferent"
                      className="h-4 w-4 border-gray-300 text-blue-600"
                      checked={!form.watch("billingAddressSame")}
                      onChange={() => form.setValue("billingAddressSame", false)}
                    />
                    <label htmlFor="billingAddressDifferent" className="text-sm">Use a different billing address</label>
                  </div>
                </div>
              </div>
              
              {/* Tip Section */}
              <div className="border-b pb-6">
                <h2 className="text-xl font-semibold mb-2">Add tip</h2>
                <p className="text-sm text-gray-600 mb-4">Show your support for the team at WOW Beverages</p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div
                    className={`border rounded-md p-4 text-center cursor-pointer ${tipAmount === "10" ? "border-blue-500 bg-blue-50" : ""}`}
                    onClick={() => form.setValue("tipAmount", "10")}
                  >
                    <div className="font-medium">10%</div>
                    <div className="text-sm text-gray-600">Ksh {(subtotal * 0.1).toFixed(2)}</div>
                  </div>
                  
                  <div
                    className={`border rounded-md p-4 text-center cursor-pointer ${tipAmount === "15" ? "border-blue-500 bg-blue-50" : ""}`}
                    onClick={() => form.setValue("tipAmount", "15")}
                  >
                    <div className="font-medium">15%</div>
                    <div className="text-sm text-gray-600">Ksh {(subtotal * 0.15).toFixed(2)}</div>
                  </div>
                  
                  <div
                    className={`border rounded-md p-4 text-center cursor-pointer ${tipAmount === "20" ? "border-blue-500 bg-blue-50" : ""}`}
                    onClick={() => form.setValue("tipAmount", "20")}
                  >
                    <div className="font-medium">20%</div>
                    <div className="text-sm text-gray-600">Ksh {(subtotal * 0.2).toFixed(2)}</div>
                  </div>
                  
                  <div
                    className={`border rounded-md p-4 text-center cursor-pointer ${tipAmount === "none" ? "border-blue-500 bg-blue-50" : ""}`}
                    onClick={() => form.setValue("tipAmount", "none")}
                  >
                    <div className="font-medium">None</div>
                  </div>
                </div>
                
                <div
                  className={`border rounded-md p-4 cursor-pointer mb-4 ${tipAmount === "custom" ? "border-blue-500 bg-blue-50" : ""}`}
                  onClick={() => form.setValue("tipAmount", "custom")}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Custom tip</span>
                    {tipAmount === "custom" && <Check className="h-5 w-5 text-blue-500" />}
                  </div>
                  
                  {tipAmount === "custom" && (
                    <div className="mt-2">
                      <Input
                        type="number"
                        placeholder="Enter custom tip amount"
                        onChange={(e) => form.setValue("customTipAmount", parseFloat(e.target.value) || 0)}
                        className="w-full"
                      />
                    </div>
                  )}
                </div>
                
                <Button
                  type="submit"
                  className="w-full mb-2"
                  disabled={isProcessing}
                >
                  {isProcessing ? "Processing..." : "Submit"}
                </Button>
                <p className="text-sm text-center text-gray-600">Thank you, we appreciate it.</p>
              </div>
              
              <Button
                type="submit"
                className="w-full"
                disabled={isProcessing}
              >
                {isProcessing ? "Processing..." : paymentMethod === "paystack" ? "Pay now" : "Complete Order"}
              </Button>
            </form>
          </Form>
        </div>
        
        <div id="content" className="lg:col-span-1">
          <div className="bg-gray-50 p-6 rounded-lg sticky top-6">
            <h2 className="text-xl font-semibold mb-4">Order summary</h2>
            <h3 className="font-medium mb-3">Shopping cart</h3>
            
            <div className="max-h-72 overflow-y-auto mb-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex mb-4 pb-4 border-b">
                  <div className={`w-16 h-16 rounded-lg mr-3 flex-shrink-0 ${item.color} relative`}>
                    <div className="absolute -top-2 -right-2 bg-gray-600 text-white w-5 h-5 flex items-center justify-center rounded-full text-xs">
                      {item.quantity}
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500">{item.volume}</p>
                  </div>
                  <p className="font-semibold">
                    Ksh {(item.priceWithVat * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
            
            <div className="mb-6">
              <h3 className="font-medium mb-2">Discount</h3>
              <div className="flex">
                <Input placeholder="Discount code" className="rounded-r-none" />
                <Button className="rounded-l-none" variant="secondary">Submit</Button>
              </div>
            </div>
            
            <div className="border-t pt-4">
              <h3 className="font-medium mb-2">Cost summary</h3>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span>Subtotal {cartItems.length > 1 ? `· ${cartItems.length} items` : ''}</span>
                  <span>Ksh {subtotal.toFixed(2)}</span>
                </div>
                
                {deliveryMethod === "ship" && (
                  <div className="flex justify-between text-sm">
                    <span>Shipping</span>
                    <span>{shippingCost === 0 ? "Free" : `Ksh ${shippingCost.toFixed(2)}`}</span>
                  </div>
                )}
                
                {tipAmount !== "none" && (
                  <div className="flex justify-between text-sm">
                    <span>Tip</span>
                    <span>Ksh {calculateTip().toFixed(2)}</span>
                  </div>
                )}
              </div>
              
              <div className="flex justify-between font-bold text-lg border-t pt-4">
                <div>
                  <span>Total</span>
                  <div className="text-xs font-normal text-gray-500">
                    Including Ksh {taxAmount.toFixed(2)} in taxes
                  </div>
                </div>
                <span>Ksh {total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
