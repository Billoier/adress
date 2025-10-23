export const addressFields = {
  US: {
    fields: [
      { key: "firstName", required: true, en: "First Name", local: "First Name", placeholder: { en: "John", local: "John" } },
      { key: "lastName", required: true, en: "Last Name", local: "Last Name", placeholder: { en: "Doe", local: "Doe" } },
      { key: "address1", required: true, en: "Street Address", local: "Street Address", placeholder: { en: "123 Main Street", local: "123 Main Street" } },
      { key: "address2", required: false, en: "Apartment/Suite (Optional)", local: "Apartment/Suite (Optional)", placeholder: { en: "Apt 4B", local: "Apt 4B" } },
      { key: "city", required: true, en: "City", local: "City", placeholder: { en: "New York", local: "New York" } },
      { key: "state", required: true, en: "State", local: "State", placeholder: { en: "Select State", local: "Select State" } },
      { key: "postalCode", required: true, en: "ZIP Code", local: "ZIP Code", placeholder: { en: "10001", local: "10001" } },
      { key: "phone", required: false, en: "Phone Number", local: "Phone Number", placeholder: { en: "+1 (555) 123-4567", local: "+1 (555) 123-4567" } }
    ]
  },
  MX: {
    fields: [
      { key: "firstName", required: true, en: "First Name", local: "Nombre", placeholder: { en: "Juan", local: "Juan" } },
      { key: "lastName", required: true, en: "Last Name", local: "Apellido", placeholder: { en: "García", local: "García" } },
      { key: "street", required: true, en: "Street", local: "Calle", placeholder: { en: "Av. Reforma", local: "Av. Reforma" } },
      { key: "number", required: true, en: "Number", local: "Número exterior", placeholder: { en: "123", local: "123" } },
      { key: "address2", required: false, en: "Interior Number (Optional)", local: "Número interior (Opcional)", placeholder: { en: "Int 4B", local: "Int 4B" } },
      { key: "neighborhood", required: true, en: "Neighborhood", local: "Colonia", placeholder: { en: "Centro", local: "Centro" } },
      { key: "city", required: true, en: "City", local: "Ciudad", placeholder: { en: "Mexico City", local: "Ciudad de México" } },
      { key: "state", required: true, en: "State", local: "Estado", placeholder: { en: "CDMX", local: "CDMX" } },
      { key: "postalCode", required: true, en: "Postal Code", local: "Código Postal", placeholder: { en: "06000", local: "06000" } },
      { key: "phone", required: false, en: "Phone Number", local: "Teléfono", placeholder: { en: "+52 55 1234 5678", local: "+52 55 1234 5678" } }
    ]
  },
  CA: {
    fields: [
      { key: "firstName", required: true, en: "First Name", local: "First Name", placeholder: { en: "John", local: "John" } },
      { key: "lastName", required: true, en: "Last Name", local: "Last Name", placeholder: { en: "Smith", local: "Smith" } },
      { key: "address1", required: true, en: "Street Address", local: "Street Address", placeholder: { en: "123 Main Street", local: "123 Main Street" } },
      { key: "address2", required: false, en: "Unit/Suite (Optional)", local: "Unit/Suite (Optional)", placeholder: { en: "Unit 4B", local: "Unit 4B" } },
      { key: "city", required: true, en: "City", local: "City", placeholder: { en: "Toronto", local: "Toronto" } },
      { key: "province", required: true, en: "Province", local: "Province", placeholder: { en: "Ontario", local: "Ontario" } },
      { key: "postalCode", required: true, en: "Postal Code", local: "Postal Code", placeholder: { en: "M5H 2N2", local: "M5H 2N2" } },
      { key: "phone", required: false, en: "Phone Number", local: "Phone Number", placeholder: { en: "+1 (416) 123-4567", local: "+1 (416) 123-4567" } }
    ]
  },
  BR: {
    fields: [
      { key: "firstName", required: true, en: "First Name", local: "Nome", placeholder: { en: "João", local: "João" } },
      { key: "lastName", required: true, en: "Last Name", local: "Sobrenome", placeholder: { en: "Silva", local: "Silva" } },
      { key: "street", required: true, en: "Street", local: "Rua", placeholder: { en: "Rua das Flores", local: "Rua das Flores" } },
      { key: "number", required: true, en: "Number", local: "Número", placeholder: { en: "123", local: "123" } },
      { key: "complement", required: false, en: "Complement (Optional)", local: "Complemento (Opcional)", placeholder: { en: "Apt 4B", local: "Apt 4B" } },
      { key: "neighborhood", required: true, en: "Neighborhood", local: "Bairro", placeholder: { en: "Copacabana", local: "Copacabana" } },
      { key: "city", required: true, en: "City", local: "Cidade", placeholder: { en: "Rio de Janeiro", local: "Rio de Janeiro" } },
      { key: "state", required: true, en: "State", local: "Estado", placeholder: { en: "RJ", local: "RJ" } },
      { key: "postalCode", required: true, en: "Postal Code", local: "CEP", placeholder: { en: "22070-900", local: "22070-900" } },
      { key: "phone", required: false, en: "Phone Number", local: "Telefone", placeholder: { en: "+55 21 1234-5678", local: "+55 21 1234-5678" } }
    ]
  },
  GB: {
    fields: [
      { key: "firstName", required: true, en: "First Name", local: "First Name", placeholder: { en: "John", local: "John" } },
      { key: "lastName", required: true, en: "Last Name", local: "Last Name", placeholder: { en: "Smith", local: "Smith" } },
      { key: "address1", required: true, en: "Street Address", local: "Street Address", placeholder: { en: "123 Baker Street", local: "123 Baker Street" } },
      { key: "address2", required: false, en: "Flat/House (Optional)", local: "Flat/House (Optional)", placeholder: { en: "Flat 4B", local: "Flat 4B" } },
      { key: "city", required: true, en: "City", local: "City", placeholder: { en: "London", local: "London" } },
      { key: "postalCode", required: true, en: "Postcode", local: "Postcode", placeholder: { en: "NW1 6XE", local: "NW1 6XE" } },
      { key: "phone", required: false, en: "Phone Number", local: "Phone Number", placeholder: { en: "+44 20 1234 5678", local: "+44 20 1234 5678" } }
    ]
  },
  FR: {
    fields: [
      { key: "firstName", required: true, en: "First Name", local: "Prénom", placeholder: { en: "Jean", local: "Jean" } },
      { key: "lastName", required: true, en: "Last Name", local: "Nom", placeholder: { en: "Dupont", local: "Dupont" } },
      { key: "address1", required: true, en: "Street and Number", local: "Rue et numéro", placeholder: { en: "123 Rue de Rivoli", local: "123 Rue de Rivoli" } },
      { key: "address2", required: false, en: "Apartment/Floor (Optional)", local: "Appartement/Étage (Optionnel)", placeholder: { en: "Appartement 4B", local: "Appartement 4B" } },
      { key: "postalCode", required: true, en: "Postal Code", local: "Code Postal", placeholder: { en: "75001", local: "75001" } },
      { key: "city", required: true, en: "City", local: "Ville", placeholder: { en: "Paris", local: "Paris" } },
      { key: "phone", required: false, en: "Phone Number", local: "Téléphone", placeholder: { en: "+33 1 23 45 67 89", local: "+33 1 23 45 67 89" } }
    ]
  },
  IT: {
    fields: [
      { key: "firstName", required: true, en: "First Name", local: "Nome", placeholder: { en: "Mario", local: "Mario" } },
      { key: "lastName", required: true, en: "Last Name", local: "Cognome", placeholder: { en: "Rossi", local: "Rossi" } },
      { key: "street", required: true, en: "Street", local: "Via", placeholder: { en: "Via Roma", local: "Via Roma" } },
      { key: "number", required: true, en: "House Number", local: "Numero civico", placeholder: { en: "123", local: "123" } },
      { key: "address2", required: false, en: "Internal Number (Optional)", local: "Numero interno (Opzionale)", placeholder: { en: "Interno 4B", local: "Interno 4B" } },
      { key: "postalCode", required: true, en: "Postal Code", local: "CAP", placeholder: { en: "00100", local: "00100" } },
      { key: "city", required: true, en: "City", local: "Città", placeholder: { en: "Roma", local: "Roma" } },
      { key: "province", required: true, en: "Province", local: "Provincia", placeholder: { en: "RM", local: "RM" } },
      { key: "phone", required: false, en: "Phone Number", local: "Telefono", placeholder: { en: "+39 06 1234 5678", local: "+39 06 1234 5678" } }
    ]
  },
  DE: {
    fields: [
      { key: "firstName", required: true, en: "First Name", local: "Vorname", placeholder: { en: "Hans", local: "Hans" } },
      { key: "lastName", required: true, en: "Last Name", local: "Nachname", placeholder: { en: "Müller", local: "Müller" } },
      { key: "street", required: true, en: "Street", local: "Straße", placeholder: { en: "Hauptstraße", local: "Hauptstraße" } },
      { key: "number", required: true, en: "House Number", local: "Hausnummer", placeholder: { en: "123", local: "123" } },
      { key: "address2", required: false, en: "Apartment/Floor (Optional)", local: "Wohnung/Etage (Optional)", placeholder: { en: "Wohnung 4B", local: "Wohnung 4B" } },
      { key: "postalCode", required: true, en: "Postal Code", local: "PLZ", placeholder: { en: "10115", local: "10115" } },
      { key: "city", required: true, en: "City", local: "Stadt", placeholder: { en: "Berlin", local: "Berlin" } },
      { key: "phone", required: false, en: "Phone Number", local: "Telefon", placeholder: { en: "+49 30 12345678", local: "+49 30 12345678" } }
    ]
  },
  ES: {
    fields: [
      { key: "firstName", required: true, en: "First Name", local: "Nombre", placeholder: { en: "Juan", local: "Juan" } },
      { key: "lastName", required: true, en: "Last Name", local: "Apellidos", placeholder: { en: "García López", local: "García López" } },
      { key: "address1", required: true, en: "Street and Number", local: "Dirección", placeholder: { en: "Calle Gran Vía 123", local: "Calle Gran Vía 123" } },
      { key: "address2", required: false, en: "Floor/Apartment (Optional)", local: "Piso/Apartamento (Opcional)", placeholder: { en: "4º B", local: "4º B" } },
      { key: "postalCode", required: true, en: "Postal Code", local: "Código Postal", placeholder: { en: "28013", local: "28013" } },
      { key: "city", required: true, en: "City", local: "Ciudad", placeholder: { en: "Madrid", local: "Madrid" } },
      { key: "province", required: true, en: "Province", local: "Provincia", placeholder: { en: "Madrid", local: "Madrid" } },
      { key: "phone", required: false, en: "Phone Number", local: "Teléfono", placeholder: { en: "+34 91 123 45 67", local: "+34 91 123 45 67" } }
    ]
  },
  NL: {
    fields: [
      { key: "firstName", required: true, en: "First Name", local: "Voornaam", placeholder: { en: "Jan", local: "Jan" } },
      { key: "lastName", required: true, en: "Last Name", local: "Achternaam", placeholder: { en: "de Vries", local: "de Vries" } },
      { key: "street", required: true, en: "Street", local: "Straat", placeholder: { en: "Damrak", local: "Damrak" } },
      { key: "number", required: true, en: "House Number", local: "Huisnummer", placeholder: { en: "123", local: "123" } },
      { key: "address2", required: false, en: "Addition (Optional)", local: "Toevoeging (optioneel)", placeholder: { en: "4B", local: "4B" } },
      { key: "postalCode", required: true, en: "Postal Code", local: "Postcode", placeholder: { en: "1012 LP", local: "1012 LP" } },
      { key: "city", required: true, en: "City", local: "Plaats", placeholder: { en: "Amsterdam", local: "Amsterdam" } },
      { key: "phone", required: false, en: "Phone Number", local: "Telefoon", placeholder: { en: "+31 20 123 4567", local: "+31 20 123 4567" } }
    ]
  }
};
