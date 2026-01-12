import React, { useState, useEffect } from 'react';
import { ScrollView, Text, View, Pressable, RefreshControl, Linking, ActivityIndicator } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { useTranslation } from '@/hooks/use-translation';
import { useColors } from '@/hooks/use-colors';
import * as Haptics from 'expo-haptics';

interface NewsArticle {
  id: string;
  title: string;
  description: string;
  date: string;
  source: string;
  url: string;
  category: 'law' | 'update' | 'tip';
}

// Mock news data - in production, this would come from an API
const MOCK_NEWS: NewsArticle[] = [
  {
    id: '1',
    title: 'Malaysian Employment Act 1955 - Overtime Regulations',
    description: 'Understanding the correct overtime multipliers: Normal Day (1.0x), Rest Day (2.0x), Public Holiday (3.0x). Employers must comply with these rates.',
    date: '2024-01-10',
    source: 'Ministry of Human Resources',
    url: 'https://www.mohr.gov.my',
    category: 'law',
  },
  {
    id: '2',
    title: 'New Minimum Wage Announcement for 2024',
    description: 'The government has announced a new minimum wage of RM1,400 per month for workers in Peninsular Malaysia, effective January 2024.',
    date: '2024-01-08',
    source: 'Ministry of Human Resources',
    url: 'https://www.mohr.gov.my',
    category: 'update',
  },
  {
    id: '3',
    title: 'Workers Rights: Know Your Entitlements',
    description: 'All workers in Malaysia are entitled to paid leave, overtime pay, and safe working conditions. Learn more about your rights as a worker.',
    date: '2024-01-05',
    source: 'Social Security Organization (SOCSO)',
    url: 'https://www.socso.gov.my',
    category: 'tip',
  },
  {
    id: '4',
    title: 'Foreign Worker Registration Requirements',
    description: 'Updated requirements for foreign workers in Malaysia. Ensure your work permit and visa are current. Penalties for non-compliance have increased.',
    date: '2024-01-01',
    source: 'Immigration Department',
    url: 'https://www.imi.gov.my',
    category: 'update',
  },
  {
    id: '5',
    title: 'Workplace Safety Standards 2024',
    description: 'New workplace safety standards have been implemented. Employers must ensure proper safety equipment and training for all workers.',
    date: '2023-12-28',
    source: 'Department of Occupational Safety and Health',
    url: 'https://www.dosh.gov.my',
    category: 'law',
  },
];

export default function NewsScreen() {
  const { t } = useTranslation();
  const colors = useColors();
  const [news, setNews] = useState<NewsArticle[]>(MOCK_NEWS);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'law' | 'update' | 'tip'>('all');

  const handleRefresh = async () => {
    setIsLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    // Simulate API call
    setTimeout(() => {
      setNews(MOCK_NEWS);
      setIsLoading(false);
    }, 1000);
  };

  const handleOpenArticle = (url: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Linking.openURL(url).catch((err) => console.error('Failed to open URL:', err));
  };

  const filteredNews =
    selectedCategory === 'all' ? news : news.filter((article) => article.category === selectedCategory);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'law':
        return colors.primary;
      case 'update':
        return colors.secondary;
      case 'tip':
        return '#F59E0B';
      default:
        return colors.muted;
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'law':
        return 'Legal';
      case 'update':
        return 'Update';
      case 'tip':
        return 'Tip';
      default:
        return 'News';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    }

    return date.toLocaleDateString('en-MY', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <ScreenContainer className="p-6">
      {/* Header */}
      <View className="gap-4 mb-6">
        <Text className="text-3xl font-bold text-foreground">Labor News & Updates</Text>
        <Text className="text-base text-muted">Stay informed about Malaysian labor law changes</Text>
      </View>

      {/* Category Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mb-6"
        contentContainerStyle={{ gap: 8 }}
      >
        {[
          { id: 'all', label: 'All' },
          { id: 'law', label: 'Legal' },
          { id: 'update', label: 'Updates' },
          { id: 'tip', label: 'Tips' },
        ].map((category) => (
          <Pressable
            key={category.id}
            onPress={() => {
              setSelectedCategory(category.id as any);
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            }}
            className="px-4 py-2 rounded-full border"
            style={{
              backgroundColor: selectedCategory === category.id ? colors.primary : colors.surface,
              borderColor: colors.primary,
            }}
          >
            <Text
              style={{
                color: selectedCategory === category.id ? '#FFFFFF' : colors.foreground,
              }}
              className="font-semibold text-sm"
            >
              {category.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* News List */}
      <ScrollView
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={handleRefresh} />}
        showsVerticalScrollIndicator={false}
      >
        <View className="gap-4 pb-6">
          {filteredNews.length === 0 ? (
            <View className="items-center justify-center py-12">
              <Text className="text-lg text-muted">No news articles found</Text>
            </View>
          ) : (
            filteredNews.map((article) => (
              <Pressable
                key={article.id}
                onPress={() => handleOpenArticle(article.url)}
                className="rounded-2xl p-4 border"
                style={{
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                }}
              >
                {/* Category Badge */}
                <View className="flex-row items-center justify-between mb-3">
                  <View
                    className="px-3 py-1 rounded-full"
                    style={{
                      backgroundColor: getCategoryColor(article.category),
                    }}
                  >
                    <Text className="text-white text-xs font-bold">
                      {getCategoryLabel(article.category)}
                    </Text>
                  </View>
                  <Text className="text-xs text-muted">{formatDate(article.date)}</Text>
                </View>

                {/* Title */}
                <Text className="text-lg font-bold text-foreground mb-2 leading-snug">
                  {article.title}
                </Text>

                {/* Description */}
                <Text className="text-sm text-muted mb-3 leading-relaxed">
                  {article.description}
                </Text>

                {/* Source */}
                <View className="flex-row items-center justify-between pt-3 border-t" style={{ borderColor: colors.border }}>
                  <Text className="text-xs text-muted font-semibold">{article.source}</Text>
                  <Text style={{ color: colors.primary }} className="text-sm font-semibold">
                    Read More →
                  </Text>
                </View>
              </Pressable>
            ))
          )}
        </View>
      </ScrollView>

      {/* Loading Indicator */}
      {isLoading && (
        <View className="absolute inset-0 items-center justify-center rounded-2xl" style={{ backgroundColor: colors.background }}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      )}
    </ScreenContainer>
  );
}
