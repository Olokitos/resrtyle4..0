import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  MessageCircle, 
  Plus, 
  Search, 
  Clock, 
  User,
  Package,
  ArrowRight
} from 'lucide-react';
import AppLayout from '@/layouts/app-layout';

interface Conversation {
  id: number;
  other_user: {
    id: number;
    name: string;
  };
  product?: {
    id: number;
    title: string;
    price: number;
    images: string[];
  };
  subject?: string;
  last_message?: {
    message: string;
    sender_id: number;
    created_at: string;
  };
  unread_count: number;
  last_message_at: string;
}

interface MessagesIndexProps {
  conversations: Conversation[];
}

export default function MessagesIndex({ conversations }: MessagesIndexProps) {
  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 24) {
      return date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      });
    } else if (diffInHours < 168) { // 7 days
      return date.toLocaleDateString('en-US', { weekday: 'short' });
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  const truncateMessage = (message: string, maxLength: number = 50) => {
    return message.length > maxLength 
      ? message.substring(0, maxLength) + '...' 
      : message;
  };

  return (
    <AppLayout>
      <Head title="Messages" />
      
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/30 dark:to-green-800/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Messages</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Chat with other users about products
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Search className="h-4 w-4 mr-2" />
                Search
              </Button>
              <Button className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                New Message
              </Button>
            </div>
          </div>

          {/* Conversations List */}
          {conversations.length === 0 ? (
            <Card className="border-gray-200 dark:border-gray-700">
              <CardContent className="p-12 text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MessageCircle className="h-12 w-12 text-pink-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  No conversations yet
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md mx-auto">
                  Start a conversation by clicking "Chat Seller" on any product in the marketplace.
                </p>
                <Link href="/marketplace">
                  <Button className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white shadow-lg px-8 py-3">
                    Browse Marketplace
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {conversations.map((conversation) => (
                <Card 
                  key={conversation.id} 
                  className="group hover:shadow-lg transition-all duration-200 hover:-translate-y-1 cursor-pointer border-gray-200 dark:border-gray-700"
                >
                  <Link href={`/messages/${conversation.id}`}>
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        {/* User Avatar */}
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                            <User className="h-6 w-6 text-white" />
                          </div>
                        </div>

                        {/* Conversation Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-pink-600 transition-colors">
                              {conversation.other_user.name}
                            </h3>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-gray-500 dark:text-gray-400">
                                {formatTime(conversation.last_message_at)}
                              </span>
                              {conversation.unread_count > 0 && (
                                <Badge className="bg-pink-600 text-white">
                                  {conversation.unread_count}
                                </Badge>
                              )}
                            </div>
                          </div>

                          {/* Product Info */}
                          {conversation.product && (
                            <div className="flex items-center space-x-2 mb-2">
                              <Package className="h-4 w-4 text-gray-400" />
                              <span className="text-sm text-gray-600 dark:text-gray-400">
                                About: {conversation.product.title}
                              </span>
                              <span className="text-sm font-medium text-green-600">
                                ₱{conversation.product.price}
                              </span>
                            </div>
                          )}

                          {/* Subject */}
                          {conversation.subject && (
                            <div className="mb-2">
                              <Badge variant="outline" className="text-xs">
                                {conversation.subject}
                              </Badge>
                            </div>
                          )}

                          {/* Last Message */}
                          {conversation.last_message && (
                            <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
                              <span className={conversation.last_message.sender_id !== conversation.other_user.id ? 'font-medium' : ''}>
                                {conversation.last_message.sender_id === conversation.other_user.id ? '' : 'You: '}
                              </span>
                              {truncateMessage(conversation.last_message.message)}
                            </p>
                          )}
                        </div>

                        {/* Arrow */}
                        <div className="flex-shrink-0">
                          <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-pink-600 transition-colors" />
                        </div>
                      </div>
                    </CardContent>
                  </Link>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
