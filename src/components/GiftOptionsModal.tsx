import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Checkbox } from './ui/checkbox';
import { X, Gift, Package, ShoppingBag } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface GiftOption {
  id: string;
  name: string;
  price: number;
  image?: string;
  description?: string;
}

interface GiftOptionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddGiftOptions?: (options: GiftOption[]) => void;
  onApply?: (options: GiftOption[]) => void;
}

export const GiftOptionsModal: React.FC<GiftOptionsModalProps> = ({
  isOpen,
  onClose,
  onAddGiftOptions,
  onApply
}) => {
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const giftCards = [
    { id: 'gc-1', name: 'Birthday Celebration', price: 0, image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=300' },
    { id: 'gc-2', name: 'Anniversary Special', price: 0, image: 'https://images.unsplash.com/photo-1606471954536-c61b909bfa88?w=300' },
    { id: 'gc-3', name: 'Thank You Card', price: 0, image: 'https://images.unsplash.com/photo-1607344645866-009c7d0fcaac?w=300' },
  ];

  const giftWraps = [
    { id: 'gw-1', name: 'Pastel Pink Wrapping', price: 3.99, description: 'Elegant pink paper with ribbon' },
    { id: 'gw-2', name: 'Yellow Sunshine Wrap', price: 3.99, description: 'Cheerful yellow with bow' },
    { id: 'gw-3', name: 'Premium Gift Box', price: 7.99, description: 'Reusable decorative box' },
  ];

  const giftBags = [
    { id: 'gb-1', name: 'Small Gift Bag', price: 2.99, description: 'Perfect for cookies and small items' },
    { id: 'gb-2', name: 'Medium Gift Bag', price: 4.99, description: 'Great for cupcakes and pastries' },
    { id: 'gb-3', name: 'Large Gift Bag', price: 6.99, description: 'Ideal for cakes and larger orders' },
  ];

  const handleOptionToggle = (optionId: string) => {
    setSelectedOptions(prev => 
      prev.includes(optionId)
        ? prev.filter(id => id !== optionId)
        : [...prev, optionId]
    );
  };

  const handleConfirm = () => {
    const allOptions = [...giftCards, ...giftWraps, ...giftBags];
    const selected = allOptions.filter(option => selectedOptions.includes(option.id));
    
    // Call the appropriate callback
    if (onApply) {
      onApply(selected);
    } else if (onAddGiftOptions) {
      onAddGiftOptions(selected);
    }
    
    onClose();
    setSelectedOptions([]);
  };

  const totalPrice = [...giftCards, ...giftWraps, ...giftBags]
    .filter(option => selectedOptions.includes(option.id))
    .reduce((sum, option) => sum + option.price, 0);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2">
              <Gift className="w-5 h-5 text-baby-pink" />
              Gift Options
            </DialogTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-6 w-6 p-0"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Gift Cards */}
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Gift className="w-5 h-5" />
              Gift Cards (Free)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {giftCards.map((card) => (
                <Card key={card.id} className="cursor-pointer hover:shadow-soft transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        checked={selectedOptions.includes(card.id)}
                        onCheckedChange={() => handleOptionToggle(card.id)}
                      />
                      <div className="flex-1">
                        <ImageWithFallback
                          src={card.image!}
                          alt={card.name}
                          className="w-full h-20 object-cover rounded-md mb-2"
                        />
                        <p className="font-medium text-sm">{card.name}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Gift Wrapping */}
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Package className="w-5 h-5" />
              Gift Wrapping
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {giftWraps.map((wrap) => (
                <Card key={wrap.id} className="cursor-pointer hover:shadow-soft transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        checked={selectedOptions.includes(wrap.id)}
                        onCheckedChange={() => handleOptionToggle(wrap.id)}
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <p className="font-medium text-sm">{wrap.name}</p>
                          <span className="text-sm font-semibold text-baby-pink">
                            +${wrap.price.toFixed(2)}
                          </span>
                        </div>
                        <p className="text-xs text-gray-600">{wrap.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Gift Bags */}
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" />
              Gift Bags
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {giftBags.map((bag) => (
                <Card key={bag.id} className="cursor-pointer hover:shadow-soft transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        checked={selectedOptions.includes(bag.id)}
                        onCheckedChange={() => handleOptionToggle(bag.id)}
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <p className="font-medium text-sm">{bag.name}</p>
                          <span className="text-sm font-semibold text-baby-pink">
                            +${bag.price.toFixed(2)}
                          </span>
                        </div>
                        <p className="text-xs text-gray-600">{bag.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-6 border-t">
          <div className="text-lg font-semibold">
            Total Gift Options: ${totalPrice.toFixed(2)}
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              onClick={handleConfirm}
              className="bg-baby-pink hover:bg-baby-pink/90 text-white"
            >
              Add to Cart
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};