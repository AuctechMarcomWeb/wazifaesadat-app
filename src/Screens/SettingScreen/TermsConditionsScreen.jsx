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
    title: 'Welcome',
    content: `Welcome to www.wazifaesadat.org

These terms and conditions outline the rules and regulations for the use of Anjuman Wazifa-e-Sadat wa Momineen's Website, located at www.wazifaesadat.org.

By accessing this website we assume you accept these terms and conditions. Do not continue to use www.wazifaesadat.org if you do not agree to take all of the terms and conditions stated on this page.

The following terminology applies to these Terms and Conditions, Privacy Statement and Disclaimer Notice and all Agreements:

"Client", "You" and "Your" refers to you, the person log on this website and compliant to the Organization's terms and conditions.

"The Organization", "Ourselves", "We", "Our" and "Us", refers to our Organization.

"Party", "Parties", or "Us", refers to both the Client and ourselves.

All terms refer to the offer, acceptance and consideration of payment necessary to undertake the process of our assistance to the Client in the most appropriate manner for the express purpose of meeting the Client's needs in respect of provision of the Organization's stated services, in accordance with and subject to, prevailing law of India.`,
  },
  {
    title: '1. Cookies',
    content: `We employ the use of cookies. By accessing www.wazifaesadat.org, you agreed to use cookies in agreement with Anjuman Wazifa-e-Sadat wa Momineen's Privacy Policy.

Most interactive websites use cookies to let us retrieve the user's details for each visit.

Cookies are used by our website to enable the functionality of certain areas to make it easier for people visiting our website.

Some of our affiliate/advertising partners may also use cookies.`,
  },
  {
    title: '2. License',
    content: `Unless otherwise stated, Anjuman Wazifa-e-Sadat wa Momineen and/or its licensors own the intellectual property rights for all material on www.wazifaesadat.org.

All intellectual property rights are reserved.

You may access this from www.wazifaesadat.org for your own personal use subjected to restrictions in these terms and conditions.

You must not:

• Republish material from www.wazifaesadat.org

• Sell, rent or sub-license material from www.wazifaesadat.org

• Reproduce, duplicate or copy material from www.wazifaesadat.org

• Redistribute content from www.wazifaesadat.org

This Agreement shall begin on the date hereof.`,
  },
  {
    title: '3. Hyperlinking to our Content',
    content: `The following organizations may link to our Website without prior written approval:

• Government agencies

• Search engines

• News organizations

We will not approve link requests from any other organizations.

If you are one of the organizations listed above and are interested in linking to our website, you must inform us by sending an e-mail to Anjuman Wazifa-e-Sadat wa Momineen.

Please include:

• Your name

• Your organization name

• Contact information

• The URL of your site

• A list of any URLs from which you intend to link to our Website

• A list of the URLs on our site to which you would like to link

No use of Anjuman Wazifa-e-Sadat wa Momineen's logo or other artwork will be allowed for linking absent a trademark license agreement.`,
  },
  {
    title: '4. iFrames',
    content: `Without prior approval and written permission, you may not create frames around our Webpages that alter in any way the visual presentation or appearance of our Website.`,
  },
  {
    title: '5. Content Liability',
    content: `We shall not be held responsible for any content that appears on any external website other than on Anjuman's: wazifaesadat.org.

No link(s) should appear on any Website that may be interpreted as libelous, obscene or criminal, or which infringes, otherwise violates, or advocates the infringement or other violation of, any third party rights.`,
  },
  {
    title: '6. Reservation of Rights',
    content: `We reserve the right to request that you remove all links or any particular link to our Website.

You approve to immediately remove all links to our Website upon request.

We also reserve the right to amend these terms and conditions and its linking policy at any time.`,
  },
  {
    title: '7. Disclaimer',
    content: `To the maximum extent permitted by applicable law, we exclude all representations, warranties and conditions relating to our website and the use of this website.

Nothing in this disclaimer will:

• Limit or exclude our or your liability for death or personal injury

• Limit or exclude our or your liability for fraud or fraudulent misrepresentation

• Limit any of our or your liabilities in any way that is not permitted under applicable law

• Exclude any of our or your liabilities that may not be excluded under applicable law

The limitations and prohibitions of liability set in this Section and elsewhere in this disclaimer:

(a) are subject to the preceding paragraph; and

(b) govern all liabilities arising under the disclaimer, including liabilities arising in contract, in tort and for breach of statutory duty.

As long as the website and the information and services on the website are provided free of charge, we will not be liable for any loss or damage of any nature.`,
  },
  {
    title: 'Thank You',
    content: `Thank you for reviewing our Terms and Conditions.

Anjuman Wazifa-e-Sadat wa Momineen

Website: www.wazifaesadat.org`,
  },
];

const TermsConditionsScreen = ({ navigation }) => {
  const handleTabPress = key => {
    if (key === 'SettingScreen') return;
    navigation?.navigate(key);
  };

  return (
    <AppLayout>
      <View style={styles.container}>
        <BackHeader navigation={navigation} title="Terms & Conditions" />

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

export default TermsConditionsScreen;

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
