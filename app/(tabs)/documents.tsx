import React, { useState, useEffect } from 'react';
import {
  ScrollView,
  Text,
  View,
  Pressable,
  Image,
  FlatList,
  Modal,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { useTranslation } from '@/hooks/use-translation';
import { useColors } from '@/hooks/use-colors';
import * as ImagePicker from 'expo-image-picker';
import * as Haptics from 'expo-haptics';
import {
  getAllDocuments,
  addDocument,
  deleteDocument,
  getExpiryStatus,
  getDaysUntilExpiry,
  getDocumentTypeLabel,
  getDocumentTypeIcon,
  copyPhotoToVault,
  Document,
  DocumentType,
} from '@/lib/document-vault';

export default function DocumentsScreen() {
  const { t } = useTranslation();
  const colors = useColors();
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [newDocumentData, setNewDocumentData] = useState({
    type: 'passport' as DocumentType,
    title: '',
    expiryDate: '',
    photoUri: '',
  });

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    setIsLoading(true);
    try {
      const docs = await getAllDocuments();
      setDocuments(docs);
    } catch (error) {
      console.error('Failed to load documents:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled) {
        const vaultUri = await copyPhotoToVault(result.assets[0].uri);
        setNewDocumentData((prev) => ({
          ...prev,
          photoUri: vaultUri,
        }));
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    } catch (error) {
      console.error('Failed to pick image:', error);
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const capturePhoto = async () => {
    try {
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled) {
        const vaultUri = await copyPhotoToVault(result.assets[0].uri);
        setNewDocumentData((prev) => ({
          ...prev,
          photoUri: vaultUri,
        }));
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    } catch (error) {
      console.error('Failed to capture photo:', error);
      Alert.alert('Error', 'Failed to capture photo');
    }
  };

  const handleAddDocument = async () => {
    if (!newDocumentData.title || !newDocumentData.photoUri) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    try {
      setIsLoading(true);
      await addDocument({
        type: newDocumentData.type,
        title: newDocumentData.title,
        expiryDate: newDocumentData.expiryDate || undefined,
        photoUri: newDocumentData.photoUri,
      });

      await loadDocuments();
      setShowAddModal(false);
      setNewDocumentData({
        type: 'passport',
        title: '',
        expiryDate: '',
        photoUri: '',
      });
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (error) {
      console.error('Failed to add document:', error);
      Alert.alert('Error', 'Failed to add document');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteDocument = (docId: string) => {
    Alert.alert('Delete Document', 'Are you sure you want to delete this document?', [
      { text: 'Cancel', onPress: () => {} },
      {
        text: 'Delete',
        onPress: async () => {
          try {
            setIsLoading(true);
            await deleteDocument(docId);
            await loadDocuments();
            setShowDetailsModal(false);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          } catch (error) {
            console.error('Failed to delete document:', error);
            Alert.alert('Error', 'Failed to delete document');
          } finally {
            setIsLoading(false);
          }
        },
        style: 'destructive',
      },
    ]);
  };

  const getExpiryColor = (expiryDate?: string) => {
    const status = getExpiryStatus(expiryDate);
    switch (status) {
      case 'expired':
        return colors.error;
      case 'expiring_soon':
        return colors.warning;
      default:
        return colors.success;
    }
  };

  const getExpiryText = (expiryDate?: string): string => {
    if (!expiryDate) return 'No expiry date';
    const days = getDaysUntilExpiry(expiryDate);
    if (days === null) return 'No expiry date';
    if (days < 0) return `Expired ${Math.abs(days)} days ago`;
    if (days === 0) return 'Expires today';
    if (days === 1) return 'Expires tomorrow';
    return `Expires in ${days} days`;
  };

  return (
    <ScreenContainer className="p-6">
      {/* Header */}
      <View className="gap-2 mb-6">
        <Text className="text-3xl font-bold text-foreground">Document Vault</Text>
        <Text className="text-base text-muted">Secure storage for your important documents</Text>
      </View>

      {isLoading && documents.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : documents.length === 0 ? (
        <View className="flex-1 items-center justify-center gap-4">
          <Text className="text-5xl">📄</Text>
          <Text className="text-lg font-semibold text-foreground">No documents yet</Text>
          <Text className="text-sm text-muted text-center">
            Add your passport, visa, or work permit photos to get started
          </Text>
          <Pressable
            onPress={() => setShowAddModal(true)}
            className="mt-4 px-6 py-3 rounded-full"
            style={{ backgroundColor: colors.primary }}
          >
            <Text className="text-white font-semibold">Add Document</Text>
          </Pressable>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          <FlatList
            scrollEnabled={false}
            data={documents}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={{ gap: 12, marginBottom: 12 }}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => {
                  setSelectedDocument(item);
                  setShowDetailsModal(true);
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                }}
                className="flex-1 rounded-2xl overflow-hidden border"
                style={{ backgroundColor: colors.surface, borderColor: colors.border }}
              >
                {/* Document Image */}
                <Image
                  source={{ uri: item.photoUri }}
                  className="w-full h-40 bg-gray-200"
                  resizeMode="cover"
                />

                {/* Document Info */}
                <View className="p-3 gap-2">
                  <View className="flex-row items-center gap-2">
                    <Text className="text-lg">{getDocumentTypeIcon(item.type)}</Text>
                    <Text className="text-sm font-semibold text-foreground flex-1">
                      {item.title}
                    </Text>
                  </View>

                  {item.expiryDate && (
                    <View
                      className="px-2 py-1 rounded-full"
                      style={{ backgroundColor: getExpiryColor(item.expiryDate) + '20' }}
                    >
                      <Text
                        className="text-xs font-semibold"
                        style={{ color: getExpiryColor(item.expiryDate) }}
                      >
                        {getExpiryText(item.expiryDate)}
                      </Text>
                    </View>
                  )}
                </View>
              </Pressable>
            )}
          />
        </ScrollView>
      )}

      {/* Add Button */}
      {documents.length > 0 && (
        <Pressable
          onPress={() => setShowAddModal(true)}
          className="mt-6 px-6 py-4 rounded-full flex-row items-center justify-center gap-2"
          style={{ backgroundColor: colors.primary }}
        >
          <Text className="text-white text-lg font-semibold">+ Add Document</Text>
        </Pressable>
      )}

      {/* Add Document Modal */}
      <Modal visible={showAddModal} animationType="slide" transparent>
        <View className="flex-1" style={{ backgroundColor: colors.background }}>
          <ScreenContainer className="p-6">
            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Header */}
              <View className="flex-row items-center justify-between mb-6">
                <Text className="text-2xl font-bold text-foreground">Add Document</Text>
                <Pressable
                  onPress={() => setShowAddModal(false)}
                  className="p-2 rounded-full"
                  style={{ backgroundColor: colors.surface }}
                >
                  <Text className="text-xl">✕</Text>
                </Pressable>
              </View>

              {/* Photo Preview */}
              {newDocumentData.photoUri ? (
                <View className="mb-6 rounded-2xl overflow-hidden border" style={{ borderColor: colors.border }}>
                  <Image
                    source={{ uri: newDocumentData.photoUri }}
                    className="w-full h-64"
                    resizeMode="cover"
                  />
                </View>
              ) : (
                <View
                  className="mb-6 h-64 rounded-2xl items-center justify-center border-2 border-dashed"
                  style={{ borderColor: colors.primary }}
                >
                  <Text className="text-5xl mb-2">📸</Text>
                  <Text className="text-sm text-muted">No photo selected</Text>
                </View>
              )}

              {/* Photo Buttons */}
              <View className="gap-3 mb-6">
                <Pressable
                  onPress={capturePhoto}
                  className="px-4 py-3 rounded-xl flex-row items-center justify-center gap-2"
                  style={{ backgroundColor: colors.primary }}
                >
                  <Text className="text-white text-lg">📷</Text>
                  <Text className="text-white font-semibold">Take Photo</Text>
                </Pressable>
                <Pressable
                  onPress={pickImage}
                  className="px-4 py-3 rounded-xl flex-row items-center justify-center gap-2 border"
                  style={{ backgroundColor: colors.surface, borderColor: colors.border }}
                >
                  <Text className="text-lg">🖼️</Text>
                  <Text className="text-foreground font-semibold">Choose from Gallery</Text>
                </Pressable>
              </View>

              {/* Document Type */}
              <Text className="text-sm font-semibold text-muted mb-2">Document Type</Text>
              <View className="gap-2 mb-6">
                {(['passport', 'visa', 'work_permit', 'other'] as DocumentType[]).map((type) => (
                  <Pressable
                    key={type}
                    onPress={() => setNewDocumentData((prev) => ({ ...prev, type }))}
                    className="px-4 py-3 rounded-xl border flex-row items-center gap-3"
                    style={{
                      backgroundColor:
                        newDocumentData.type === type ? colors.primary : colors.surface,
                      borderColor: newDocumentData.type === type ? colors.primary : colors.border,
                    }}
                  >
                    <Text className="text-lg">{getDocumentTypeIcon(type)}</Text>
                    <Text
                      className="font-semibold flex-1"
                      style={{
                        color: newDocumentData.type === type ? '#FFFFFF' : colors.foreground,
                      }}
                    >
                      {getDocumentTypeLabel(type as DocumentType)}
                    </Text>
                  </Pressable>
                ))}
              </View>

              {/* Title */}
              <Text className="text-sm font-semibold text-muted mb-2">Document Title</Text>
              <View
                className="px-4 py-3 rounded-xl border mb-6"
                style={{ borderColor: colors.border }}
              >
                <Text
                  className="text-base text-foreground"
                  onPress={() => {
                    // In a real app, this would be a TextInput
                    Alert.prompt('Document Title', 'Enter a title for this document', [
                      { text: 'Cancel', onPress: () => {} },
                      {
                        text: 'Save',
                        onPress: (title: string | undefined) => {
                          if (title) {
                            setNewDocumentData((prev) => ({ ...prev, title }));
                          }
                        },
                      },
                    ]);
                  }}
                >
                  {newDocumentData.title || 'Tap to enter title...'}
                </Text>
              </View>

              {/* Expiry Date */}
              <Text className="text-sm font-semibold text-muted mb-2">Expiry Date (Optional)</Text>
              <Pressable
                onPress={() => {
                  Alert.prompt('Expiry Date', 'Enter expiry date (YYYY-MM-DD)', [
                    { text: 'Cancel', onPress: () => {} },
                    {
                      text: 'Save',
                      onPress: (date: string | undefined) => {
                        if (date) {
                          setNewDocumentData((prev) => ({ ...prev, expiryDate: date }));
                        }
                      },
                    },
                  ]);
                }}
                className="px-4 py-3 rounded-xl border mb-6"
                style={{ borderColor: colors.border, backgroundColor: colors.surface }}
              >
                <Text className="text-base text-foreground">
                  {newDocumentData.expiryDate || 'Tap to set expiry date...'}
                </Text>
              </Pressable>

              {/* Action Buttons */}
              <View className="gap-3">
                <Pressable
                  onPress={handleAddDocument}
                  disabled={isLoading}
                  className="px-6 py-4 rounded-full flex-row items-center justify-center"
                  style={{ backgroundColor: colors.primary, opacity: isLoading ? 0.5 : 1 }}
                >
                  {isLoading ? (
                    <ActivityIndicator color="#FFFFFF" />
                  ) : (
                    <Text className="text-white font-semibold text-lg">Save Document</Text>
                  )}
                </Pressable>
                <Pressable
                  onPress={() => setShowAddModal(false)}
                  className="px-6 py-4 rounded-full border"
                  style={{ borderColor: colors.border, backgroundColor: colors.surface }}
                >
                  <Text className="text-foreground font-semibold text-center">Cancel</Text>
                </Pressable>
              </View>
            </ScrollView>
          </ScreenContainer>
        </View>
      </Modal>

      {/* Document Details Modal */}
      {selectedDocument && (
        <Modal visible={showDetailsModal} animationType="slide" transparent>
          <View className="flex-1" style={{ backgroundColor: colors.background }}>
            <ScreenContainer className="p-6">
              <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View className="flex-row items-center justify-between mb-6">
                  <Text className="text-2xl font-bold text-foreground">Document Details</Text>
                  <Pressable
                    onPress={() => setShowDetailsModal(false)}
                    className="p-2 rounded-full"
                    style={{ backgroundColor: colors.surface }}
                  >
                    <Text className="text-xl">✕</Text>
                  </Pressable>
                </View>

                {/* Document Image */}
                <Image
                  source={{ uri: selectedDocument.photoUri }}
                  className="w-full h-80 rounded-2xl mb-6"
                  resizeMode="cover"
                />

                {/* Document Info */}
                <View className="gap-4 mb-6">
                  <View className="gap-2">
                    <Text className="text-sm font-semibold text-muted">Type</Text>
                    <Text className="text-lg font-semibold text-foreground">
                      {getDocumentTypeIcon(selectedDocument.type)}{' '}
                      {getDocumentTypeLabel(selectedDocument.type)}
                    </Text>
                  </View>

                  <View className="gap-2">
                    <Text className="text-sm font-semibold text-muted">Title</Text>
                    <Text className="text-lg font-semibold text-foreground">
                      {selectedDocument.title}
                    </Text>
                  </View>

                  {selectedDocument.expiryDate && (
                    <View className="gap-2">
                      <Text className="text-sm font-semibold text-muted">Expiry Date</Text>
                      <View
                        className="px-3 py-2 rounded-lg"
                        style={{
                          backgroundColor: getExpiryColor(selectedDocument.expiryDate) + '20',
                        }}
                      >
                        <Text
                          className="font-semibold"
                          style={{ color: getExpiryColor(selectedDocument.expiryDate) }}
                        >
                          {selectedDocument.expiryDate}
                        </Text>
                        <Text
                          className="text-sm"
                          style={{ color: getExpiryColor(selectedDocument.expiryDate) }}
                        >
                          {getExpiryText(selectedDocument.expiryDate)}
                        </Text>
                      </View>
                    </View>
                  )}

                  <View className="gap-2">
                    <Text className="text-sm font-semibold text-muted">Upload Date</Text>
                    <Text className="text-base text-foreground">{selectedDocument.uploadDate}</Text>
                  </View>
                </View>

                {/* Delete Button */}
                <Pressable
                  onPress={() => handleDeleteDocument(selectedDocument.id)}
                  className="px-6 py-4 rounded-full flex-row items-center justify-center"
                  style={{ backgroundColor: colors.error }}
                >
                  <Text className="text-white font-semibold text-lg">Delete Document</Text>
                </Pressable>
              </ScrollView>
            </ScreenContainer>
          </View>
        </Modal>
      )}
    </ScreenContainer>
  );
}
