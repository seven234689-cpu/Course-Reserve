import { useRoute, useLocation } from "wouter";
import { courses } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, CreditCard, Wallet, QrCode, CheckCircle, Lock } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/lib/i18n";

export default function Booking() {
  const [, params] = useRoute("/booking/:id");
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { language, t } = useLanguage();
  const courseId = params ? parseInt(params.id) : 0;
  const course = courses.find(c => c.id === courseId);
  
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("qr");

  if (!course) {
    return <div className="flex items-center justify-center h-screen">Course not found</div>;
  }

  const handlePayment = () => {
    setStep(2);
    
    setTimeout(() => {
      setStep(3);
      toast({
        title: t('success'),
        description: t('successDesc'),
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 h-16 flex items-center">
          <Button variant="ghost" onClick={() => window.history.back()} className="mr-4">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back
          </Button>
          <div className="font-heading font-bold text-lg">{t('checkout')}</div>
          <div className="ml-auto text-sm text-muted-foreground flex items-center gap-1">
            <Lock className="h-3 w-3" /> Encrypted Payment
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-12">
        {step === 3 ? (
          <div className="max-w-md mx-auto text-center py-12">
            <div className="h-24 w-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
            <h1 className="font-heading text-3xl font-bold mb-4">{t('success')}</h1>
            <p className="text-muted-foreground mb-8">
              {t('successDesc')}: <strong>{course.title[language]}</strong>
            </p>
            <div className="space-y-3">
              <Button onClick={() => setLocation('/')} className="w-full h-12">
                Go to Lessons
              </Button>
              <Button variant="outline" onClick={() => setLocation('/')} className="w-full">
                Back to Home
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="lg:col-span-2 space-y-6">
              
              {/* Account Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Learner Info</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" placeholder="John Doe" defaultValue="Guest User" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="john@example.com" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card>
                <CardHeader>
                  <CardTitle>{t('paymentMethod')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <RadioGroupItem value="qr" id="qr" className="peer sr-only" />
                      <Label
                        htmlFor="qr"
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer transition-all"
                      >
                        <QrCode className="mb-3 h-6 w-6" />
                        QR Code
                      </Label>
                    </div>
                    <div>
                      <RadioGroupItem value="card" id="card" className="peer sr-only" />
                      <Label
                        htmlFor="card"
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer transition-all"
                      >
                        <CreditCard className="mb-3 h-6 w-6" />
                        Credit Card
                      </Label>
                    </div>
                    <div>
                      <RadioGroupItem value="wallet" id="wallet" className="peer sr-only" />
                      <Label
                        htmlFor="wallet"
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer transition-all"
                      >
                        <Wallet className="mb-3 h-6 w-6" />
                        E-Wallet
                      </Label>
                    </div>
                  </RadioGroup>

                  <div className="mt-6 p-4 bg-slate-50 rounded-lg border">
                    {paymentMethod === 'qr' && (
                      <div className="text-center">
                        <div className="bg-white p-4 inline-block rounded-lg shadow-sm mb-2 border">
                          <img src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" alt="QR Code" className="w-32 h-32 opacity-50" />
                        </div>
                        <p className="text-sm text-muted-foreground">Scan with your banking app</p>
                      </div>
                    )}
                    {paymentMethod === 'card' && (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label>Card Number</Label>
                          <Input placeholder="0000 0000 0000 0000" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Expiry</Label>
                            <Input placeholder="MM/YY" />
                          </div>
                          <div className="space-y-2">
                            <Label>CVC</Label>
                            <Input placeholder="123" />
                          </div>
                        </div>
                      </div>
                    )}
                    {paymentMethod === 'wallet' && (
                      <div className="text-center py-4 text-muted-foreground">
                        You will be redirected to complete payment
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-4">
                      <img src={course.image} alt="Course" className="h-16 w-24 object-cover rounded-md" />
                      <div className="flex-1">
                        <h4 className="font-bold text-sm line-clamp-2">{course.title[language]}</h4>
                        <p className="text-xs text-muted-foreground mt-1">by {course.instructor[language]}</p>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Original Price</span>
                        <span className="line-through text-muted-foreground">฿{(course.price * 1.5).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Price</span>
                        <span>฿{course.price.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-green-600 font-medium">
                        <span>Discount (33%)</span>
                        <span>-฿{(course.price * 0.5).toLocaleString()}</span>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="flex justify-between items-center font-bold text-lg">
                      <span>Total</span>
                      <span className="text-primary">฿{course.price.toLocaleString()}</span>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button 
                      className="w-full h-12 text-lg font-bold" 
                      onClick={handlePayment}
                      disabled={step === 2}
                    >
                      {step === 2 ? "Processing..." : t('confirmPayment')}
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
