const {
  solution
} = require('../src/2-undergroundTicket.js');

const testSuiteName = '2-undergroundTicket'

describe(testSuiteName, () => {
  it('Test 1', () => {
    expect((solution(
      ...Object.values({
        stationsA:
        ["Green Park",
         "Holborn"],
        stationsB:
        ["Mile End",
         "Bow Road"],
        stationsC:
        ["Forest Hill",
         "Balham"],
        origin: "Forest Hill",
        destination: "Green Park",
        })
    ))).toEqual("ABC");
  });
  it('Test 2', () => {
    expect((solution(
      ...Object.values({
        stationsA:
        ["Green Park",
         "Holborn"],
        stationsB:
        ["Mile End",
         "Bow Road"],
        stationsC:
        ["Forest Hill",
         "Balham"],
        origin: "Holborn",
        destination: "Green Park"
        })
    ))).toEqual("AB");
  });
  it('Test 3', () => {
    expect((solution(
      ...Object.values({
        stationsA: ["Green Park"],
        stationsB: ["Mile End"],
        stationsC: ["Forest Hill"],
        origin: "Holborn",
        destination: "Forest Hill"
        })
    ))).toEqual("");
  });
  it('Test 4', () => {
    expect((solution(
      ...Object.values({
        stationsA: ["Parsons Green"],
        stationsB: ["Oxford Circus"],
        stationsC:
        ["Wimbledon Park",
         "Northolt",
         "Becontree"],
        origin: "Northolt",
        destination: "Oxford Circus"
        })
    ))).toEqual("BC");
  });
  it('Test 5', () => {
    expect((solution(
      ...Object.values({
        stationsA:
        ["Dagenham Heathway",
         "Swiss Cottage"],
        stationsB:
        ["Buckhurst Hill",
         "Green Park"],
        stationsC:
        ["Heathrow Terminal 5",
         "Holloway Road",
         "East Acton",
         "Stonebridge Park",
         "Cannon Street",
         "Temple"],
        origin: "Buckhurst Hill",
        destination: "Green Park"
        })
    ))).toEqual("AB");
  });
  it('Test 6', () => {
    expect((solution(
      ...Object.values({
        stationsA:
        ["Surrey Quays",
         "Golders Green"],
        stationsB:
        ["Gunnersbury",
         "Victoria",
         "Tooting Bec",
         "West Acton"],
        stationsC:
        ["Aldgate East",
         "Monument",
         "Willesden Junction",
         "Canons Park",
         "Northwood",
         "Charing Cross",
         "Knightsbridge",
         "Bermondsey",
         "Highgate"],
        origin: "City Road",
        destination: "Canons Park"
        })
    ))).toEqual("");
  });
  it('Test 7', () => {
    expect((solution(
      ...Object.values({
        stationsA:
        ["Snaresbrook",
         "Rayners Lane",
         "Baker Street",
         "Ruislip Manor"],
        stationsB:
        ["Uxbridge",
         "East Ham",
         "Oakwood",
         "Latimer Road"],
        stationsC:
        ["London Bridge",
         "Tufnell Park",
         "Blackfriars",
         "Barkingside",
         "St John's Wood",
         "North Harrow",
         "Dollis Hill",
         "North Wembley",
         "Borough",
         "South Wimbledon",
         "Upney",
         "Wimbledon Park"],
        origin: "Uxbridge",
        destination: "Dollis Hill"
        })
    ))).toEqual("BC");
  });
  it('Test 8', () => {
    expect((solution(
      ...Object.values({
        stationsA:
        ["East Finchley",
         "King's Cross",
         "Totteridge",
         "South Woodford"],
        stationsB:
        ["Ruislip",
         "Chorleywood",
         "St John's Wood",
         "Osterley"],
        stationsC:
        ["New Cross Gate",
         "Oval",
         "Tooting Broadway",
         "Southfields",
         "South Kenton",
         "Royal Oak",
         "Heathrow Airport Terminal 1",
         "Dagenham East",
         "Bank",
         "Kenton",
         "Kilburn Park",
         "Buckhurst Hill"],
        origin: "Mark Lane and Tower Hill",
        destination: "Kilburn Park"
        })
    ))).toEqual("");
  });
  it('Test 9', () => {
    expect((solution(
      ...Object.values({
        stationsA:
        ["Upton Park",
         "Liverpool Street",
         "Heathrow Terminal 5",
         "Hounslow Central"],
        stationsB:
        ["Sudbury Hill",
         "Victoria",
         "South Kenton",
         "South Ealing",
         "Blackhorse Road",
         "Covent Garden",
         "Westbourne Park"],
        stationsC:
        ["Stamford Brook",
         "Moor Park",
         "Cockfosters",
         "Marble Arch",
         "Colindale",
         "Hendon Central",
         "Alperton",
         "Wembley Park",
         "Dagenham East",
         "Bounds Green",
         "Plaistow",
         "Bank",
         "Regent's Park",
         "Walthamstow Central",
         "Aldgate",
         "Westminster",
         "Maida Vale",
         "Barking",
         "Kentish Town"],
        origin: "Hounslow Central",
        destination: "Moor Park"
        })
    ))).toEqual("ABC");
  });
  it('Test 10', () => {
    expect((solution(
      ...Object.values({
        stationsA:
        ["Pinner",
         "Leyton",
         "Bermondsey",
         "West Brompton"],
        stationsB:
        ["Arnos Grove",
         "Ruislip Manor",
         "Alperton",
         "Heathrow Terminal 4",
         "Camden Town",
         "Upney",
         "Euston Square"],
        stationsC:
        ["Shoreditch",
         "St James's Park",
         "Marble Arch",
         "Hammersmith (District & Piccadilly)",
         "Hounslow West",
         "Putney Bridge",
         "Northolt",
         "Willesden Green",
         "Aldgate",
         "Northwood",
         "Debden",
         "Westbourne Park",
         "West Hampstead",
         "Southgate",
         "Oxford Circus",
         "Morden",
         "Ealing Common",
         "Euston",
         "Richmond"],
        origin: "Wood Lane",
        destination: "Euston"
        })
    ))).toEqual("");
  });
})
