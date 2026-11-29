// Terms and policies page (/policies): Sasha's text, word for word.
//
// Each document has a number, a title, an id (its web address: /policies#privacy) and parts.
// A part's body is a list of blocks:
//   'Text'                             a paragraph
//   { label: 'Bold start:', text: '' } a paragraph that starts in bold
//   { list: [ ... ] }                  a bullet list (items: 'Text' or { label, text })
// Email addresses become clickable on their own. [Brackets] are still to be filled in.

export const policies = {
  heading: 'Terms & Policies',
  backLabel: 'Back to the website',
  contentsLabel: 'Contents',
  description: 'Terms & conditions, cancellation and refund policy, free first class, right of withdrawal, privacy policy and community guidelines.',

  documents: [
    {
      id: 'terms',
      number: '1',
      title: 'Terms & Conditions',
      updated: 'Last updated: 27 November 2026',
      parts: [
        {
          number: '1.1',
          title: 'Who I am',
          body: [
            'These terms apply to all classes and packs sold by Aleksandra Larionova, tax number 319323293, Rua da Ilha de Sao Tome 8, 1E, Lisboa, Portugal (“I”, “me”). You can reach me at sashalarionova1@gmail.com. By booking, you (“you”) agree to these terms.',
          ],
        },
        {
          number: '1.2',
          title: 'What I offer',
          body: [
            {
              list: [
                { label: 'Group online pilates class:', text: '50 minutes, live on Google Meet, suitable for all levels.' },
                { label: 'Private online pilates class:', text: 'one-on-one, live on Google Meet, tailored to your goals.' },
                { label: 'Free first class:', text: 'see section 1.8 and 2A.' },
              ],
            },
            'Current classes, schedule and prices are shown on my website and in the booking system. Prices are in EURO and include VAT.',
          ],
        },
        {
          number: '1.3',
          title: 'Booking and payment',
          body: [
            'You book through Acuity Scheduling and pay through Stripe. Your booking is confirmed when you receive a confirmation email with your Google Meet link. You will receive an invoice or receipt for each payment.',
          ],
        },
        {
          number: '1.4',
          title: 'Who can join',
          body: ['Classes are for adults (18+).'],
        },
        {
          number: '1.5',
          title: 'What you need',
          body: [
            'A mat, comfortable clothing, a stable internet connection, a safe space big enough to move, and a device with a camera and sound. Props such as weights, yoga blocks or a pilates ball are optional. Tell me if you plan to use them.',
          ],
        },
        {
          number: '1.6',
          title: 'Your health and safety',
          body: [
            'Pilates is physical exercise and carries a risk of injury. Please complete the health questionnaire before your first class, tell me about injuries, pregnancy or medical conditions, and talk to your doctor if you are unsure whether pilates is right for you. You are responsible for working at a level that is safe for you, and you can stop at any time. My classes are not medical advice or treatment. See also the Waiver & Informed Consent.',
          ],
        },
        {
          number: '1.7',
          title: 'Cancellation, rescheduling and refunds',
          body: ['See the Cancellation, Rescheduling & Refund Policy (section 2). It forms part of these terms.'],
        },
        {
          number: '1.8',
          title: 'Free first class',
          body: [
            'New clients can book one free first class. [Fill in: it applies to group classes / group and private classes; one per person; cannot be combined with other offers; the same 12-hour cancellation rule applies, and missing a free class without cancelling means the offer is used.]',
          ],
        },
        {
          number: '1.9',
          title: 'My classes, my content',
          body: [
            'Please do not record, screenshot or share classes or Meet links. Classes and any materials I share are for your own personal use. I will not record classes without asking you first.',
          ],
        },
        {
          number: '1.10',
          title: 'Community guidelines',
          body: [
            'Our classes are a friendly, respectful space. Please follow the Community Guidelines (section 6). I may remove anyone who is disruptive or disrespectful from a class without refund.',
          ],
        },
        {
          number: '1.11',
          title: 'Technical problems',
          body: [
            'Online classes depend on technology. If I have a technical problem, I will reschedule your class or refund you. If you have a technical problem on your side, message me as soon as you can and I will do my best to help, but I cannot guarantee a refund or a replacement class.',
          ],
        },
        {
          number: '1.12',
          title: 'My responsibility',
          body: [
            'I will teach with care and professional skill. I am not responsible for injuries or losses caused by you ignoring my instructions, hiding relevant health information or practising in an unsafe space. Nothing in these terms limits any rights you have as a consumer that cannot be limited by law, or my liability for things the law does not allow me to limit.',
          ],
        },
        {
          number: '1.13',
          title: 'Your personal data',
          body: ['How I handle your data is explained in the Privacy Policy (section 5).'],
        },
        {
          number: '1.14',
          title: 'Changes',
          body: ['I may update these terms. The version that applied when you booked is the one that applies to your booking.'],
        },
        {
          number: '1.15',
          title: 'Law and complaints',
          body: [
            'These terms are governed by Portuguese law. This does not take away the mandatory consumer rights that apply where you live. If you have a complaint, please write to me at sashalarionova1@gmail.com first.',
          ],
        },
      ],
    },

    {
      id: 'cancellation',
      number: '2',
      title: 'Cancellation, Rescheduling & Refund Policy',
      parts: [
        {
          number: '2.1',
          title: 'If you cancel or reschedule',
          body: [
            {
              list: [
                { label: '12 hours or more before class:', text: 'cancel or reschedule for free. A single class is refunded to your original payment method. A class from a pack is returned to your pack.' },
                { label: 'Less than 12 hours before class, or if you do not show up:', text: 'the class is used and cannot be refunded or replaced. If something unexpected happens, message me and I will do my best to help.' },
              ],
            },
            { label: 'How to cancel:', text: 'use the link in your confirmation email, or message me at sashalarionova1@gmail.com.' },
          ],
        },
        {
          number: '2.2',
          title: 'If I cancel or reschedule',
          body: [
            'If I cancel a class, I will let you know as soon as possible. You can choose a new time or a full refund (or the class returned to your pack).',
          ],
        },
        {
          number: '2.3',
          title: 'Refunds',
          body: ['Refunds go back to your original payment method, usually within 5 to 10 working days, depending on your bank.'],
        },
        {
          number: '2.4',
          title: 'Your 14-day right of withdrawal',
          body: ['See section 4.'],
        },
        {
          number: '2.5',
          title: 'Late arrival',
          body: ['If you join late, the class still ends at the scheduled time. Please join a few minutes early to test your camera.'],
        },
      ],
    },

    {
      id: 'free-class',
      number: '2A',
      title: 'Free First Class Policy',
      parts: [
        {
          number: '2A.1',
          title: 'Who can book',
          body: [
            'The free first class is for people who have never had a class with me. It is one per person.',
            'It is available for group classes only.',
            'I will give you a one-time code on my website. Enter it at checkout to book your free class.',
            'If someone books more than one free class, I may cancel the extra bookings or charge the standard price.',
          ],
        },
        {
          number: '2A.2',
          title: 'Card required',
          body: [
            'To book your free class, you need to add a payment card. You are not charged for the class itself. The card is only used if you cancel late or miss the class, as explained below. When you enter your card, your bank or card provider may show a small temporary authorisation to check that the card works. It is cancelled automatically and is not a charge.',
          ],
        },
        {
          number: '2A.3',
          title: 'Cancelling or rescheduling',
          body: [
            {
              list: [
                { label: '12 hours or more before class:', text: 'cancel or reschedule for free, and your free class stays available.' },
                { label: 'Less than 12 hours before class, or if you do not show up:', text: 'I will charge €10 to the card you added, unless you have a reason to cancel the class.' },
              ],
            },
          ],
        },
        {
          number: '2A.4',
          title: 'Cancellation reasons (no fee)',
          body: [
            'I will not charge the €10 if you cancel late or miss the class because of:',
            {
              list: [
                'Illness or injury',
                'A health emergency or sudden hospital visit',
                'Illness or an emergency involving a child, family member or someone you care for',
                'Bereavement',
                'An accident or an unexpected emergency (at home, on the road or while travelling)',
                'A serious disruption you could not fix in time, such as a power or internet outage, or major travel disruption',
                'Another serious, unforeseen event.',
              ],
            },
            { label: 'Reasons that do not count:', text: 'forgetting, oversleeping, a change of plans or changing your mind.' },
            { label: 'How to tell me:', text: 'message me at sashalarionova1@gmail.com as soon as you can, ideally before class and no later than 24 hours after it. A short message is enough. I will not ask for details or medical proof.' },
          ],
        },
        {
          number: '2A.5',
          title: 'After your free class',
          body: [
            'If you attend, your free class is used. If you cancel in time, or I cancel, your free class stays available and you can book it again. Ordinary class prices apply to every class after that.',
          ],
        },
      ],
    },

    {
      id: 'withdrawal',
      number: '4',
      title: 'Right of Withdrawal',
      parts: [
        {
          number: '4.1',
          title: 'Notice',
          body: [
            'If you are a consumer in the EU, you have the right to withdraw from your purchase within 14 days, without giving a reason. The 14 days start on the day you buy.',
            'To withdraw, send me a clear message at [email] saying that you wish to withdraw, with your name and the booking or pack you bought. You may use this sentence: “I withdraw from my purchase of [class/pack] on [date], name: [your name].”',
            'I will refund what you paid within 14 days of receiving your message, to your original payment method.',
          ],
        },
        {
          number: '4.2',
          title: 'If your classes start within the 14 days',
          body: [
            'If you ask me to start your classes before the 14 days are over, and you then withdraw, you will pay for the classes you have already used, in proportion to the total price. If a class has been fully delivered, you lose your right of withdrawal for that class, but only if you agreed to this before it started.',
          ],
        },
      ],
    },

    {
      id: 'privacy',
      number: '5',
      title: 'Privacy Policy',
      updated: 'Last updated: [date]',
      parts: [
        {
          number: '5.1',
          title: 'Who is responsible for your data',
          body: [
            'Aleksandra Larionova, Rua da Ilha de Sao Tome 8, 1E, Lisboa, Portugal, email sashalarionova1@gmail.com. I decide why and how your personal data is used (the “controller”).',
          ],
        },
        {
          number: '5.2',
          title: 'What data I collect and why',
          body: ['[Fill in: what data I collect and why.]'],
        },
        {
          number: '5.3',
          title: 'Who I share your data with',
          body: [
            'Only companies that help me run my classes (“processors”), under agreements that protect your data:',
            {
              list: [
                { label: 'Acuity Scheduling / Squarespace:', text: 'bookings and forms' },
                { label: 'Stripe:', text: 'payments' },
                { label: 'Google (Meet, email):', text: 'classes and messages' },
              ],
            },
            'I do not sell your data. Some of these companies are based outside the EU (for example, in the US). They use safeguards required by law, such as standard contractual clauses or approved data-transfer frameworks.',
          ],
        },
        {
          number: '5.4',
          title: 'How long I keep your data',
          body: [
            {
              list: [
                { label: 'Booking and client records:', text: '2 years after your last class' },
                { label: 'Health information:', text: 'deleted 12 months after your last class, or earlier if you ask' },
                { label: 'Invoices:', text: '2 years after your last class' },
              ],
            },
          ],
        },
        {
          number: '5.5',
          title: 'Your rights',
          body: [
            'You can ask me to see, correct, delete or export your data, to limit how I use it, or to object. You can withdraw consent at any time (this does not affect what I did before). Email me at sashalarionova1@gmail.com. You can also complain to the data protection authority: Comissão Nacional de Proteção de Dados (CNPD).',
          ],
        },
        {
          number: '5.6',
          title: 'Recording',
          body: ['I do not record classes without asking you first.'],
        },
        {
          number: '5.7',
          title: 'Changes',
          body: ['I will update this page when something changes.'],
        },
      ],
    },

    {
      id: 'community',
      number: '6',
      title: 'Community Guidelines',
      intro: 'Welcome! This is a friendly, joyful space, and a few simple rules help keep it that way:',
      parts: [
        {
          body: [
            {
              list: [
                { label: 'Be kind.', text: 'Everyone is at a different level. Support one another and respect each person’s pace.' },
                { label: 'Come as you are.', text: 'Cameras on is lovely, so I can see and guide you, but you are never required to show anything you are not comfortable with. Tell me if you prefer it off.' },
                { label: 'Listen to your body.', text: 'Modify, rest or stop whenever you need to. There’s no competing here.' },
                { label: 'Respect privacy.', text: 'What happens in class stays in class. No recording, screenshots or sharing of Meet links or other people’s names and images.' },
                { label: 'Keep it positive.', text: 'No discrimination, harassment or unkind comments, in class or in our chats. I may remove anyone who breaks these rules.' },
                { label: 'Tell me what you need.', text: 'If something hurts or feels off, say so. I would love to help.' },
              ],
            },
          ],
        },
      ],
    },
  ],
};
