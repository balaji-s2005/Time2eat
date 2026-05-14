import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { QrCode, CheckCircle2, Download } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Payment = () => {
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const [isPaid, setIsPaid] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [orderId] = useState(() => `ORD${Date.now()}`);
  const navigate = useNavigate();
  const totalPrice = getTotalPrice();

  if (cartItems.length === 0 && !isPaid) {
    navigate("/menu");
    return null;
  }

  const handlePayment = () => {
    if (!customerName || !customerPhone) {
      toast.error("Please fill in your details");
      return;
    }
    setIsPaid(true);
    toast.success("Payment successful!");
  };

  const handleDownloadReceipt = () => {
    const receiptContent = `
TIME2EAT - Payment Receipt
========================
Order ID: ${orderId}
Date: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}

Customer Details:
Name: ${customerName}
Phone: ${customerPhone}

Items Ordered:
${cartItems.map((item) => `${item.name} × ${item.quantity} - ₹${item.price * item.quantity}`).join("\n")}

Total Amount: ₹${totalPrice}

Thank you for your order!
========================
    `;

    const blob = new Blob([receiptContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `receipt-${orderId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    
    toast.success("Receipt downloaded!");
  };

  const handleNewOrder = () => {
    clearCart();
    setIsPaid(false);
    navigate("/menu");
  };

  if (isPaid) {
    return (
      <div className="min-h-screen bg-gradient-subtle flex items-center justify-center py-12">
        <Card className="max-w-2xl w-full mx-4 p-8">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent/10">
              <CheckCircle2 className="h-12 w-12 text-accent" />
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-2">Payment Successful!</h1>
              <p className="text-muted-foreground">
                Your order has been confirmed
              </p>
            </div>

            <Card className="p-6 bg-muted/30">
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Order ID:</span>
                  <span className="font-bold">{orderId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Customer:</span>
                  <span className="font-medium">{customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Phone:</span>
                  <span className="font-medium">{customerPhone}</span>
                </div>
                <Separator />
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span>₹{item.price * item.quantity}</span>
                  </div>
                ))}
                <Separator />
                <div className="flex justify-between text-xl font-bold">
                  <span>Total Paid:</span>
                  <span className="text-primary">₹{totalPrice}</span>
                </div>
              </div>
            </Card>

            <div className="flex gap-4 justify-center">
              <Button
                onClick={handleDownloadReceipt}
                variant="outline"
                size="lg"
              >
                <Download className="mr-2 h-5 w-5" />
                Download Receipt
              </Button>
              <Button
                onClick={handleNewOrder}
                className="bg-gradient-warm"
                size="lg"
              >
                New Order
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-subtle py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Payment</h1>
          <p className="text-muted-foreground">
            Complete your order by scanning the QR code
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Customer Details */}
          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4">Customer Details</h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="Enter your name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  placeholder="Enter your phone number"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                />
              </div>
            </div>
          </Card>

          {/* QR Code Payment */}
          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4">Scan to Pay</h2>
            <div className="flex flex-col items-center space-y-4">
              <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center border-2 border-border">
                <div className="text-center">
                  <QrCode className="h-32 w-32 mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground">
                    UPI QR Code
                  </p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground text-center">
                Scan this QR code with any UPI app to pay ₹{totalPrice}
              </p>
            </div>
          </Card>
        </div>

        {/* Order Summary */}
        <Card className="mt-6 p-6">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>
          <div className="space-y-3">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between">
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span className="font-medium">
                  ₹{item.price * item.quantity}
                </span>
              </div>
            ))}
            <Separator className="my-4" />
            <div className="flex justify-between text-xl font-bold">
              <span>Total Amount</span>
              <span className="text-primary text-2xl">₹{totalPrice}</span>
            </div>
          </div>
          <Button
            onClick={handlePayment}
            className="w-full mt-6 bg-gradient-warm"
            size="lg"
          >
            Confirm Payment
          </Button>
        </Card>
      </div>
    </div>
  );
};

export default Payment;
