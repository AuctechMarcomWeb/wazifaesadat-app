import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import BackHeader from '../../components/BackHeader/BackHeader';
import AppLayout from '../../components/AppLayout/AppLayout';
import BottomNav from '../../components/BottomNav/BottomNav';
import Colors from '../../themes/colors';
import { FontFamily, FontSize } from '../../themes/typography';
import { logout } from '../../redux/slice/userSlice';

const SettingsScreen = ({ navigation, onLogout }) => {
  const dispatch = useDispatch();
  const { loginData, profile } = useSelector(state => state.user);

  const fullName = profile?.name || loginData?.Name || 'Member';
  const email = profile?.email || loginData?.Email || 'Not Available';

  // Bottom Navigation
  const handleTabPress = key => {
    if (key === 'SettingScreen') return;
    navigation?.navigate(key);
  };

  // Logout Confirmation
  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout from your account?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.removeItem('authToken');
              await AsyncStorage.removeItem('userData');
              dispatch(logout());
              onLogout?.();
            } catch (error) {
              Alert.alert('Error', 'Failed to logout. Please try again.');
            }
          },
        },
      ],
    );
  };

  // Simple Setting Row (Icon + Title + Arrow)
  const SettingRow = ({ icon, title, onPress, danger = false }) => (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.settingRow}
      onPress={onPress}
      disabled={!onPress}
    >
      <MaterialCommunityIcons
        name={icon}
        size={22}
        color={danger ? '#E53945' : Colors.primary}
        style={styles.rowIcon}
      />

      <Text
        style={[styles.settingTitle, danger && styles.dangerText]}
        numberOfLines={1}
      >
        {title}
      </Text>

      <MaterialCommunityIcons
        name="chevron-right"
        size={22}
        color={danger ? '#E53945' : '#9AA6B2'}
      />
    </TouchableOpacity>
  );

  return (
    <AppLayout>
      <View style={styles.container}>
        <BackHeader navigation={navigation} title="Settings" />

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* Profile Card */}
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.profileCard}
            onPress={() => navigation.navigate('ProfileScreen')}
          >
            <View style={styles.profileIcon}>
              <MaterialCommunityIcons
                name="account-circle"
                size={wp('14%')}
                color={Colors.primary}
              />
            </View>

            <View style={styles.profileInfo}>
              <Text style={styles.profileName} numberOfLines={1}>
                {fullName}
              </Text>
              <Text style={styles.profileEmail} numberOfLines={1}>
                {email}
              </Text>
            </View>

            <MaterialCommunityIcons
              name="chevron-right"
              size={24}
              color="#9AA6B2"
            />
          </TouchableOpacity>

          {/* Single Clean Card with Dividers */}
          <View style={styles.card}>
            <SettingRow
              icon="account-edit-outline"
              title="Edit Profile"
              onPress={() => navigation.navigate('EditProfileScreen')}
            />
            <View style={styles.divider} />

            <SettingRow
              icon="lock-outline"
              title="Change Password"
              onPress={() => navigation.navigate('EditProfileScreen')}
            />
            <View style={styles.divider} />

            <SettingRow
              icon="shield-lock-outline"
              title="Privacy Policy"
              onPress={() => navigation.navigate('PrivacyPolicy')}
            />
            <View style={styles.divider} />

            <SettingRow
              icon="file-document-outline"
              title="Terms & Conditions"
              onPress={() => navigation.navigate('TermsConditions')}
            />
            <View style={styles.divider} />

            <SettingRow
              icon="information-outline"
              title="About Us"
              onPress={() => navigation.navigate('AboutApp')}
            />
            <View style={styles.divider} />

            <SettingRow
              icon="logout"
              title="Logout"
              onPress={handleLogout}
              danger
            />
          </View>
        </ScrollView>
      </View>

      <BottomNav active="SettingScreen" onPress={handleTabPress} />
    </AppLayout>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F6F3',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: wp('4%'),
    paddingTop: hp('2%'),
    paddingBottom: hp('5%'),
  },

  // Profile Card
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: wp('4%'),
    borderRadius: wp('3.5%'),
    marginBottom: hp('2%'),
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  profileIcon: {
    width: wp('14%'),
    height: wp('14%'),
    borderRadius: wp('7%'),
    backgroundColor: '#E3F1EA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flex: 1,
    marginLeft: wp('3.5%'),
  },
  profileName: {
    fontSize: FontSize.md,
    fontFamily: FontFamily.semiBold,
    color: '#064D32',
  },
  profileEmail: {
    fontSize: FontSize.xs,
    fontFamily: FontFamily.regular,
    color: '#888888',
    marginTop: hp('0.3%'),
  },

  // Single Unified Card
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: wp('3.5%'),
    paddingHorizontal: wp('4%'),
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  // Simple Row
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp('1.9%'),
  },
  rowIcon: {
    marginRight: wp('3.5%'),
  },
  settingTitle: {
    flex: 1,
    fontSize: FontSize.base,
    fontFamily: FontFamily.medium,
    color: '#064D32',
  },
  dangerText: {
    color: '#E53945',
  },

  // Clean Full/Indented Divider
  divider: {
    height: 1,
    backgroundColor: '#EEF2F0',
  },
});