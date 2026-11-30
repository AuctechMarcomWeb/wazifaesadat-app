import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import BackHeader from '../../components/BackHeader/BackHeader';
import AppLayout from '../../components/AppLayout/AppLayout';
import BottomNav from '../../components/BottomNav/BottomNav';
import Colors from '../../themes/colors';
import { FontFamily, FontSize } from '../../themes/typography';

const SECTIONS = [
  {
    title: 'Introduction',
    content: `Last updated: June 23, 2024

This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.

We use Your Personal data to provide and improve the Service. By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy.`,
  },
  {
    title: '1. Interpretation and Definitions',
    content: `Interpretation

The words of which the initial letter is capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.

Definitions

• Account means a unique account created for You to access our Service or parts of our Service.

• Organization (referred to as either "the Organization", "We", "Us" or "Our" in this Agreement) refers to Anjuman Wazifa-e-Sadat wa Momineen, Wazifa Manzil, Ahmed Nagar, Aligarh, U.P.-202002.

• Cookies are small files placed on Your device containing details of Your browsing history.

• Country refers to: India.

• Device means any device that can access the Service such as a computer, cellphone or tablet.

• Personal Data is any information relating to an identified or identifiable individual.

• Service refers to the Website.

• Service Provider means any person who processes data on behalf of the Organization.

• Usage Data refers to data collected automatically from use of the Service.

• You means the individual using the Service or the legal entity represented by that individual.

• Website refers to Anjuman Wazifa-e-Sadat wa Momineen, accessible from www.wazifaesadat.org`,
  },
  {
    title: '2. Collecting and Using Your Personal Data',
    content: `Types of Data Collected

Personal Data

While using Our Service, We may ask You to provide Us with certain personally identifiable information. Personally identifiable information may include, but is not limited to:

• Email address
• First name and last name
• Phone number
• Address, State, City & Pin code

Usage Data

Usage Data is collected automatically when using the Service and may include IP address, browser type, browser version, pages visited, time spent, device identifiers, and diagnostic data.

If accessed via mobile, We may collect mobile device type, ID, IP address, OS, and browser.`,
  },
  {
    title: '3. Tracking Technologies and Cookies',
    content: `We use Cookies and similar tracking technologies such as beacons, tags, and scripts to track activity and store information.

Cookies or Browser Cookies

Small files placed on Your device. You may refuse cookies via browser settings.

Web Beacons

Small electronic files allowing analysis of website usage and email performance.

For more information about the cookies we use and your choices, please visit our Cookies Policy or the Cookies section of our Privacy Policy.`,
  },
  {
    title: '4. Use of Your Personal Data',
    content: `The Organization may use Personal Data for the following purposes:

• To provide and maintain our Service
• To manage Your Account
• For contract performance
• To contact You via email, calls, SMS, notifications
• To provide news, offers, and updates
• To manage requests
• For analytics, trends, and service improvement

Sharing Your Personal Data

We may share Your personal information in the following situations:

With Service Providers:
We may share Your personal information with Service Providers to monitor and analyze the use of our Service, to contact You.

With Your consent:
We may disclose Your personal information for any other purpose with Your consent.`,
  },
  {
    title: '5. Retention of Your Personal Data',
    content: `The Organization will retain Your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy.

We will retain and use Your Personal Data to the extent necessary to comply with our legal obligations, resolve disputes, and enforce our legal agreements and policies.

Usage Data is generally retained for a shorter period of time, except when used to strengthen security or improve functionality, or when We are legally obligated to retain it for longer periods.`,
  },
  {
    title: '6. Transfer of Your Personal Data',
    content: `Your information may be transferred to and maintained on computers located outside of Your state, province, country or other governmental jurisdiction where the data protection laws may differ.

Your consent to this Privacy Policy followed by Your submission of such information represents Your agreement to that transfer.

The Organization will take all steps reasonably necessary to ensure Your data is treated securely.`,
  },
  {
    title: '7. Delete Your Personal Data',
    content: `You have the right to delete or request that We assist in deleting the Personal Data that We have collected about You.

You may update, amend, or delete Your information at any time by signing in to Your Account and visiting the account settings section.

You may also contact Us directly.

Please note that We may need to retain certain information when we have a legal obligation to do so.`,
  },
  {
    title: '8. Disclosure of Your Personal Data',
    content: `Business Transactions

If the Organization is merged into another organization, Your Personal Data may be transferred with prior notice.

Law Enforcement

The Organization may be required to disclose Your Personal Data if required by law or in response to valid requests by public authorities.

Other Legal Requirements

The Organization may disclose Your Personal Data in good faith to:

• Comply with a legal obligation
• Protect and defend the rights or property of the Organization
• Prevent or investigate possible wrongdoing in connection with the Service
• Protect the personal safety of Users of the Service or the public
• Protect against legal liability`,
  },
  {
    title: '9. Security of Your Personal Data',
    content: `The security of Your Personal Data is important to Us, but no method of transmission over the Internet or electronic storage is 100% secure.

While We strive to use commercially acceptable means to protect Your Personal Data, We cannot guarantee its absolute security.`,
  },
  {
    title: "10. Children's Privacy",
    content: `Our Service does not address anyone under the age of 18.

We do not knowingly collect personally identifiable information from anyone under the age of 18.

If You are a parent or guardian and aware that Your child has provided Us with Personal Data, please contact Us and We will take steps to remove that information from Our servers.`,
  },
  {
    title: '11. Links to Other Websites',
    content: `Our Service may contain links to other websites not operated by Us.

We strongly advise You to review the Privacy Policy of every site You visit.

We have no control over and assume no responsibility for the content, privacy policies or practices of any third party sites or services.`,
  },
  {
    title: '12. Changes to this Privacy Policy',
    content: `We may update Our Privacy Policy from time to time.

We will notify You of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.

You are advised to review this Privacy Policy periodically for any changes.`,
  },
  {
    title: '13. Contact Us',
    content: `If you have any questions about this Privacy Policy, You can contact us:

By visiting:
www.wazifaesadat.org

Thank you for reviewing our Privacy Policy.`,
  },
];

const PrivacyPolicyScreen = ({ navigation }) => {
  const handleTabPress = key => {
    if (key === 'SettingScreen') return;
    navigation?.navigate(key);
  };

  return (
    <AppLayout>
      <View style={styles.container}>
        <BackHeader navigation={navigation} title="Privacy Policy" />

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {SECTIONS.map((item, index) => (
            <View
              key={item.title}
              style={[
                styles.section,
                index === SECTIONS.length - 1 && styles.lastSection,
              ]}
            >
              <Text style={styles.sectionTitle}>{item.title}</Text>
              <Text style={styles.sectionContent}>{item.content}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      <BottomNav active="SettingScreen" onPress={handleTabPress} />
    </AppLayout>
  );
};

export default PrivacyPolicyScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: '#F1F6F3',
  },
  scrollView: {
    flex: 1,
    width: '100%',
  },
  scrollContent: {
    width: '100%',
    paddingHorizontal: wp('4.5%'),
    paddingTop: hp('2%'),
    paddingBottom: hp('4%'),
  },
  section: {
    width: '100%',
    marginBottom: hp('2.2%'),
    paddingBottom: hp('2%'),
    borderBottomWidth: 1,
    borderBottomColor: '#DCE5E0',
  },
  lastSection: {
    marginBottom: 0,
    paddingBottom: 0,
    borderBottomWidth: 0,
  },
  sectionTitle: {
    fontSize: FontSize.base,
    fontFamily: FontFamily.semiBold,
    color: Colors.TitleColor,
    marginBottom: hp('0.7%'),
  },
  sectionContent: {
    fontSize: FontSize.sm,
    fontFamily: FontFamily.regular,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
});