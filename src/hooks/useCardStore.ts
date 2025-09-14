import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserCard, CreditCard } from '@/types/card';

interface CardStore {
  userCards: UserCard[];
  addCard: (card: CreditCard) => void;
  removeCard: (cardId: string) => void;
  toggleCardActive: (cardId: string) => void;
  getActiveCards: () => UserCard[];
}

export const useCardStore = create<CardStore>()(
  persist(
    (set, get) => ({
      userCards: [],
      
      addCard: (card: CreditCard) => {
        const userCard: UserCard = {
          ...card,
          dateAdded: new Date().toISOString(),
          isActive: true,
        };
        
        set((state) => ({
          userCards: [...state.userCards, userCard],
        }));
      },
      
      removeCard: (cardId: string) => {
        set((state) => ({
          userCards: state.userCards.filter(card => card.id !== cardId),
        }));
      },
      
      toggleCardActive: (cardId: string) => {
        set((state) => ({
          userCards: state.userCards.map(card =>
            card.id === cardId ? { ...card, isActive: !card.isActive } : card
          ),
        }));
      },
      
      getActiveCards: () => {
        return get().userCards.filter(card => card.isActive);
      },
    }),
    {
      name: 'card-optimizer-storage',
    }
  )
);