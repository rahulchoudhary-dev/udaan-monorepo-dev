'use strict';

/**
 * Seeds all flat lookup lists used by the employer registration wizard.
 * `icon` holds a stable key that the client maps to an icon component.
 */

const GROUPS = {
  business_category: [
    ['hospital', 'Hospital / Clinic', 'अस्पताल / क्लिनिक'],
    ['hotel', 'Hotel / Restaurant / Dhaba', 'होटल / रेस्तरां / ढाबा'],
    ['education', 'College / School / Coaching', 'कॉलेज / स्कूल / कोचिंग'],
    ['retail', 'Retail Shop', 'रिटेल दुकान'],
    ['salon', 'Salon / Beauty', 'सैलून / ब्यूटी'],
    ['workshop', 'Workshop / Manufacturing', 'वर्कशॉप / मैन्युफैक्चरिंग'],
    ['kirana', 'Kirana / Grocery', 'किराना / ग्रोसरी'],
    ['mall', 'Mall / Complex', 'मॉल / कॉम्प्लेक्स'],
    ['construction', 'Construction', 'निर्माण'],
    ['logistics', 'Logistics / Delivery', 'लॉजिस्टिक्स / डिलीवरी'],
    ['other', 'Other', 'अन्य'],
  ],
  organization_size: [
    ['1-10', '1–10 people', '1–10 लोग'],
    ['11-50', '11–50 people', '11–50 लोग'],
    ['51-200', '51–200 people', '51–200 लोग'],
    ['200+', '200+ people', '200+ लोग'],
  ],
  legal_entity_type: [
    ['proprietorship', 'Proprietorship', 'प्रोप्राइटरशिप'],
    ['partnership', 'Partnership', 'पार्टनरशिप'],
    ['pvt-ltd', 'Private Limited', 'प्राइवेट लिमिटेड'],
    ['trust', 'Trust / Society', 'ट्रस्ट / सोसाइटी'],
    ['government', 'Government', 'सरकारी'],
    ['other', 'Other', 'अन्य'],
  ],
  hiring_role: [
    ['housekeeping', 'Cleaning / Housekeeping', 'सफाई / हाउसकीपिंग'],
    ['helper', 'Helper', 'हेल्पर'],
    ['billing', 'Billing / Counter', 'बिलिंग / काउंटर'],
    ['cook', 'Cook / Kitchen', 'रसोइया / किचन'],
    ['waiter', 'Waiter / Steward', 'वेटर / स्टीवर्ड'],
    ['security', 'Security Guard', 'सिक्योरिटी गार्ड'],
    ['nursing', 'Nursing / Ward support', 'नर्सिंग / वार्ड सहायक'],
    ['teaching', 'Teaching / Lab assistant', 'शिक्षण / लैब सहायक'],
    ['reception', 'Reception / Front desk', 'रिसेप्शन / फ्रंट डेस्क'],
    ['delivery', 'Delivery', 'डिलीवरी'],
    ['driver', 'Driver', 'ड्राइवर'],
    ['salon-assistant', 'Salon assistant', 'सैलून सहायक'],
    ['sales', 'Sales', 'सेल्स'],
    ['other', 'Other', 'अन्य'],
  ],
  employment_type: [
    ['full-time', 'Full-time', 'फुल-टाइम'],
    ['part-time', 'Part-time', 'पार्ट-टाइम'],
    ['daily-wage', 'Daily wage', 'दैनिक मजदूरी'],
    ['contract', 'Contract', 'कॉन्ट्रैक्ट'],
  ],
  shift_pattern: [
    ['day', 'Day', 'दिन', 'sun'],
    ['night', 'Night', 'रात', 'moon'],
    ['rotational', 'Rotational', 'रोटेशनल', 'refresh'],
  ],
  contact_method: [
    ['call', 'Call', 'कॉल', 'phone'],
    ['whatsapp', 'WhatsApp', 'व्हाट्सएप', 'chat'],
    ['in-app', 'In-app', 'ऐप में', 'smartphone'],
  ],
  perk: [
    ['meals', 'Food / Meals', 'खाना / भोजन', 'utensils'],
    ['stay', 'Accommodation / Stay', 'रहने की जगह', 'bed'],
    ['transport', 'Transport / Pickup', 'ट्रांसपोर्ट / पिकअप', 'car'],
    ['pf-esi', 'PF & ESI', 'पीएफ और ईएसआई', 'shield-check'],
    ['health-insurance', 'Health insurance', 'स्वास्थ्य बीमा', 'heart-pulse'],
    ['uniform', 'Uniform provided', 'वर्दी दी जाती है', 'shirt'],
    ['paid-leave', 'Paid leave', 'सवेतन छुट्टी', 'calendar'],
    ['weekly-off', 'Weekly off', 'साप्ताहिक छुट्टी', 'sun'],
    ['festival-bonus', 'Festival bonus', 'त्योहार बोनस', 'gift'],
    ['overtime', 'Overtime pay', 'ओवरटाइम भुगतान', 'clock'],
    ['on-time-salary', 'On-time salary', 'समय पर वेतन', 'rupee'],
    ['training', 'Training provided', 'ट्रेनिंग दी जाती है', 'graduation-cap'],
    ['incentives', 'Incentives / Commission', 'इंसेंटिव / कमीशन', 'trending-up'],
  ],
  designation: [
    ['owner', 'Owner', 'मालिक'],
    ['proprietor', 'Proprietor', 'प्रोप्राइटर'],
    ['director', 'Director', 'निदेशक'],
    ['hr-manager', 'HR Manager', 'एचआर मैनेजर'],
    ['manager', 'Manager', 'मैनेजर'],
    ['supervisor', 'Supervisor', 'सुपरवाइज़र'],
    ['administrator', 'Administrator', 'एडमिनिस्ट्रेटर'],
    ['recruiter', 'Recruiter', 'भर्तीकर्ता'],
    ['other', 'Other', 'अन्य'],
  ],
};

module.exports = {
  async up(queryInterface) {
    const now = new Date();
    const rows = [];
    for (const [group, entries] of Object.entries(GROUPS)) {
      entries.forEach(([value, labelEn, labelHi, icon], index) => {
        rows.push({
          group,
          value,
          label_en: labelEn,
          label_hi: labelHi,
          icon: icon || null,
          sort_order: index,
          created_at: now,
          updated_at: now,
        });
      });
    }
    // Idempotent: skip rows that already exist (unique group+value).
    await queryInterface.bulkInsert('options', rows, { ignoreDuplicates: true });
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('options', null, {});
  },
};
