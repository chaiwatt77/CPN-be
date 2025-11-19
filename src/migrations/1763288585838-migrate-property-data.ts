import { MigrationInterface, QueryRunner } from 'typeorm';

export class MigratePropertyData1763288585838 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS users (
        id          UUID NOT NULL DEFAULT uuid_generate_v4(),
        full_name   VARCHAR(255) NOT NULL,
        email       VARCHAR(255) NOT NULL,
        username    VARCHAR(255) NOT NULL,
        created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE (email),
        UNIQUE (username)
      );
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS properties (
        id            UUID NOT NULL DEFAULT uuid_generate_v4(),
        name          VARCHAR(255) NOT NULL,
        description   TEXT,
        thumbnail     VARCHAR(500),
        image_list    TEXT[] DEFAULT '{}',
        address       VARCHAR(500),
        district      VARCHAR(255),
        sub_district  VARCHAR(255),
        country       VARCHAR(255) DEFAULT 'Thailand',
        postal_code   VARCHAR(20),
        price         FLOAT NOT NULL,
        created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id)
      );
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS favorite_properties (
        user_id     UUID NOT NULL,
        property_id UUID NOT NULL,
        created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (user_id, property_id),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE,
        FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE ON UPDATE CASCADE
      );
    `);

    await queryRunner.query(`
  CREATE INDEX IF NOT EXISTS idx_users_created_at
  ON users (created_at);
`);

    await queryRunner.query(`
  CREATE INDEX IF NOT EXISTS idx_properties_price
  ON properties (price);
`);

    await queryRunner.query(`
  CREATE INDEX IF NOT EXISTS idx_properties_created_at
  ON properties (created_at);
`);

    await queryRunner.query(`
  CREATE INDEX IF NOT EXISTS idx_favorite_properties_property_id
  ON favorite_properties (property_id);
`);

    await queryRunner.query(`
  CREATE INDEX IF NOT EXISTS idx_properties_district
  ON properties (district);
`);

    await queryRunner.query(`
  CREATE INDEX IF NOT EXISTS idx_properties_sub_district
  ON properties (sub_district);
`);

    await queryRunner.query(`
  CREATE INDEX IF NOT EXISTS idx_properties_district_price
  ON properties (district, price);
`);

    await queryRunner.query(`
      INSERT INTO users (full_name, email, username)
      VALUES
        ('Alice Doe', 'alice@example.com', 'alice'),
        ('Bob Smith', 'bob@example.com', 'bob'),
        ('Charlie Chan', 'charlie@example.com', 'charlie');
    `);

    await queryRunner.query(`
      INSERT INTO properties
        (name, description, thumbnail, image_list, address, district, sub_district, postal_code, price)
      VALUES
        ('Cozy Studio in City Center',
          'สตูดิโอขนาดกะทัดรัดใจกลางเมือง ใกล้รถไฟฟ้าและห้างสรรพสินค้า เหมาะสำหรับคนทำงาน',
          'https://placehold.co/600x400?text=Property+1',
          ARRAY[
            'https://placehold.co/800x600?text=Property+1+-+1',
            'https://placehold.co/800x600?text=Property+1+-+2',
            'https://placehold.co/800x600?text=Property+1+-+3'
          ],
          '123 Sukhumvit Road', 'Khlong Toei', 'Khlong Tan', '10110', 8500.0),

        ('Modern Condo with River View',
          'คอนโดสไตล์โมเดิร์น วิวแม่น้ำ เจ้าพระยา บรรยากาศเงียบสงบ',
          'https://placehold.co/600x400?text=Property+2',
          ARRAY[
            'https://placehold.co/800x600?text=Property+2+-+1',
            'https://placehold.co/800x600?text=Property+2+-+2',
            'https://placehold.co/800x600?text=Property+2+-+3'
          ],
          '88 Charoen Nakhon Road', 'Khlong San', 'Khlong Ton Sai', '10600', 15000.0),

        ('Luxury Pool Villa',
          'พูลวิลล่าหรูส่วนตัวพร้อมสระน้ำและสวน เหมาะสำหรับครอบครัวหรือกลุ่มเพื่อน',
          'https://placehold.co/600x400?text=Property+3',
          ARRAY[
            'https://placehold.co/800x600?text=Property+3+-+1',
            'https://placehold.co/800x600?text=Property+3+-+2',
            'https://placehold.co/800x600?text=Property+3+-+3'
          ],
          '50 Patong Beach Road', 'Kathu', 'Patong', '83150', 45000.0),

        ('Beachfront Apartment',
          'อพาร์ตเมนต์ติดริมทะเลพัทยา เดินลงชายหาดได้ ใกล้ร้านอาหารและคาเฟ่',
          'https://placehold.co/600x400?text=Property+4',
          ARRAY[
            'https://placehold.co/800x600?text=Property+4+-+1',
            'https://placehold.co/800x600?text=Property+4+-+2',
            'https://placehold.co/800x600?text=Property+4+-+3'
          ],
          '199 Beach Road', 'Bang Lamung', 'Na Kluea', '20150', 18000.0),

        ('Garden House with Parking',
          'บ้านพร้อมสวนและที่จอดรถกว้างขวาง บรรยากาศร่มรื่นในเชียงใหม่',
          'https://placehold.co/600x400?text=Property+5',
          ARRAY[
            'https://placehold.co/800x600?text=Property+5+-+1',
            'https://placehold.co/800x600?text=Property+5+-+2',
            'https://placehold.co/800x600?text=Property+5+-+3'
          ],
          '45 Canal Road', 'Mueang Chiang Mai', 'Suthep', '50200', 12000.0),

        ('Minimal Loft Style Condo',
          'คอนโดสไตล์ลอฟต์มินิมอล ภายในโปร่งโล่ง เน้นโทนขาวเทา',
          'https://placehold.co/600x400?text=Property+6',
          ARRAY[
            'https://placehold.co/800x600?text=Property+6+-+1',
            'https://placehold.co/800x600?text=Property+6+-+2',
            'https://placehold.co/800x600?text=Property+6+-+3'
          ],
          '299 Rama 4 Road', 'Khlong Toei', 'Khlong Toei', '10110', 20000.0),

        ('Family Home near BTS',
          'บ้านเดี่ยวสำหรับครอบครัว ใกล้สถานี BTS เดินทางสะดวก',
          'https://placehold.co/600x400?text=Property+7',
          ARRAY[
            'https://placehold.co/800x600?text=Property+7+-+1',
            'https://placehold.co/800x600?text=Property+7+-+2',
            'https://placehold.co/800x600?text=Property+7+-+3'
          ],
          '77 Sukhumvit 101', 'Phra Khanong', 'Bang Chak', '10260', 25000.0),

        ('Serviced Apartment Monthly',
          'เซอร์วิสอพาร์ตเมนต์ รายเดือน มีบริการทำความสะอาดและฟิตเนส',
          'https://placehold.co/600x400?text=Property+8',
          ARRAY[
            'https://placehold.co/800x600?text=Property+8+-+1',
            'https://placehold.co/800x600?text=Property+8+-+2',
            'https://placehold.co/800x600?text=Property+8+-+3'
          ],
          '12 Ratchadaphisek Road', 'Huai Khwang', 'Din Daeng', '10400', 13000.0),

        ('Mountain View Cabin',
          'บ้านไม้สไตล์เคบิน วิวภูเขา เหมาะสำหรับสายธรรมชาติ',
          'https://placehold.co/600x400?text=Property+9',
          ARRAY[
            'https://placehold.co/800x600?text=Property+9+-+1',
            'https://placehold.co/800x600?text=Property+9+-+2',
            'https://placehold.co/800x600?text=Property+9+-+3'
          ],
          '21 Doi Tung Road', 'Mae Sai', 'Huai Khrai', '57130', 10000.0),

        ('High-Rise Condo 30th Floor',
          'คอนโดชั้นสูง ชั้น 30 วิวเมืองแบบพาโนรามา',
          'https://placehold.co/600x400?text=Property+10',
          ARRAY[
            'https://placehold.co/800x600?text=Property+10+-+1',
            'https://placehold.co/800x600?text=Property+10+-+2',
            'https://placehold.co/800x600?text=Property+10+-+3'
          ],
          '500 Ratchadaphisek Road', 'Huai Khwang', 'Huai Khwang', '10310', 22000.0),

        ('Townhome with 3 Bedrooms',
          'ทาวน์โฮม 3 ห้องนอน เหมาะสำหรับครอบครัวขนาดกลาง',
          'https://placehold.co/600x400?text=Property+11',
          ARRAY[
            'https://placehold.co/800x600?text=Property+11+-+1',
            'https://placehold.co/800x600?text=Property+11+-+2',
            'https://placehold.co/800x600?text=Property+11+-+3'
          ],
          '55 Rattanathibet Road', 'Mueang Nonthaburi', 'Bang Kraso', '11000', 16000.0),

        ('Studio near University',
          'ห้องสตูดิโอใกล้มหาวิทยาลัย เหมาะสำหรับนักศึกษาและอาจารย์',
          'https://placehold.co/600x400?text=Property+12',
          ARRAY[
            'https://placehold.co/800x600?text=Property+12+-+1',
            'https://placehold.co/800x600?text=Property+12+-+2',
            'https://placehold.co/800x600?text=Property+12+-+3'
          ],
          '10 Phahon Yothin Road', 'Chatuchak', 'Lat Yao', '10900', 8000.0),

        ('Condo with Co-working Space',
          'คอนโดที่มี Co-working space ในตัว เหมาะกับสาย remote work',
          'https://placehold.co/600x400?text=Property+13',
          ARRAY[
            'https://placehold.co/800x600?text=Property+13+-+1',
            'https://placehold.co/800x600?text=Property+13+-+2',
            'https://placehold.co/800x600?text=Property+13+-+3'
          ],
          '200 Rama 9 Road', 'Huai Khwang', 'Bang Kapi', '10310', 17000.0),

        ('Riverside House with Yard',
          'บ้านริมน้ำพร้อมสนามหญ้ากว้าง บรรยากาศดี เหมาะสำหรับครอบครัว',
          'https://placehold.co/600x400?text=Property+14',
          ARRAY[
            'https://placehold.co/800x600?text=Property+14+-+1',
            'https://placehold.co/800x600?text=Property+14+-+2',
            'https://placehold.co/800x600?text=Property+14+-+3'
          ],
          '88 U-Thong Road', 'Phra Nakhon Si Ayutthaya', 'Pratu Chai', '13000', 14000.0),

        ('Beach Bungalow',
          'บังกะโลติดทะเล บรรยากาศเงียบสงบที่กระบี่',
          'https://placehold.co/600x400?text=Property+15',
          ARRAY[
            'https://placehold.co/800x600?text=Property+15+-+1',
            'https://placehold.co/800x600?text=Property+15+-+2',
            'https://placehold.co/800x600?text=Property+15+-+3'
          ],
          '33 Ao Nang Beach', 'Mueang Krabi', 'Ao Nang', '81180', 20000.0),

        ('Compact Condo near MRT',
          'คอนโดขนาดกะทัดรัด ใกล้ MRT เดินเพียงไม่กี่นาที',
          'https://placehold.co/600x400?text=Property+16',
          ARRAY[
            'https://placehold.co/800x600?text=Property+16+-+1',
            'https://placehold.co/800x600?text=Property+16+-+2',
            'https://placehold.co/800x600?text=Property+16+-+3'
          ],
          '150 Ratchadaphisek Road', 'Din Daeng', 'Din Daeng', '10400', 11000.0),

        ('Penthouse with Private Terrace',
          'เพนต์เฮาส์หรูพร้อมระเบียงส่วนตัว วิวเมืองแบบ 360 องศา',
          'https://placehold.co/600x400?text=Property+17',
          ARRAY[
            'https://placehold.co/800x600?text=Property+17+-+1',
            'https://placehold.co/800x600?text=Property+17+-+2',
            'https://placehold.co/800x600?text=Property+17+-+3'
          ],
          '1 Wireless Road', 'Pathum Wan', 'Lumphini', '10330', 60000.0),

        ('Country Style House',
          'บ้านสไตล์ชนบท บรรยากาศธรรมชาติ เงียบสงบที่กาญจนบุรี',
          'https://placehold.co/600x400?text=Property+18',
          ARRAY[
            'https://placehold.co/800x600?text=Property+18+-+1',
            'https://placehold.co/800x600?text=Property+18+-+2',
            'https://placehold.co/800x600?text=Property+18+-+3'
          ],
          '70 River Kwai Road', 'Mueang Kanchanaburi', 'Ban Nuea', '71000', 13000.0),

        ('Condo near Office District',
          'คอนโดใกล้ย่านออฟฟิศ เหมาะสำหรับคนทำงานในเมือง',
          'https://placehold.co/600x400?text=Property+19',
          ARRAY[
            'https://placehold.co/800x600?text=Property+19+-+1',
            'https://placehold.co/800x600?text=Property+19+-+2',
            'https://placehold.co/800x600?text=Property+19+-+3'
          ],
          '99 Sathorn Road', 'Sathon', 'Yan Nawa', '10120', 19000.0),

        ('Studio with City Skyline View',
          'สตูดิโอวิวสกายไลน์กรุงเทพฯ เหมาะสำหรับคนอยู่คนเดียว',
          'https://placehold.co/600x400?text=Property+20',
          ARRAY[
            'https://placehold.co/800x600?text=Property+20+-+1',
            'https://placehold.co/800x600?text=Property+20+-+2',
            'https://placehold.co/800x600?text=Property+20+-+3'
          ],
          '300 Rama 3 Road', 'Bang Kho Laem', 'Bang Khlo', '10120', 12500.0),

        ('Luxury Beachfront Condo',
          'คอนโดหรูติดชายหาดหัวหิน พร้อมสิ่งอำนวยความสะดวกครบครัน',
          'https://placehold.co/600x400?text=Property+21',
          ARRAY[
            'https://placehold.co/800x600?text=Property+21+-+1',
            'https://placehold.co/800x600?text=Property+21+-+2',
            'https://placehold.co/800x600?text=Property+21+-+3'
          ],
          '180 Petchkasem Road', 'Hua Hin', 'Nong Kae', '77110', 35000.0),

        ('Modern House in Gated Community',
          'บ้านเดี่ยวสมัยใหม่ในหมู่บ้านจัดสรร มีระบบรักษาความปลอดภัย 24 ชม.',
          'https://placehold.co/600x400?text=Property+22',
          ARRAY[
            'https://placehold.co/800x600?text=Property+22+-+1',
            'https://placehold.co/800x600?text=Property+22+-+2',
            'https://placehold.co/800x600?text=Property+22+-+3'
          ],
          '500 Srinagarindra Road', 'Prawet', 'Prawet', '10250', 28000.0),

        ('Vintage Apartment',
          'อพาร์ตเมนต์สไตล์วินเทจ ตกแต่งคลาสสิก เหมาะสำหรับสายคาเฟ่',
          'https://placehold.co/600x400?text=Property+23',
          ARRAY[
            'https://placehold.co/800x600?text=Property+23+-+1',
            'https://placehold.co/800x600?text=Property+23+-+2',
            'https://placehold.co/800x600?text=Property+23+-+3'
          ],
          '22 Yaowarat Road', 'Samphanthawong', 'Samphanthawong', '10100', 9000.0),

        ('Condo with Sky Garden',
          'คอนโดพร้อมสวนลอยฟ้า พื้นที่ส่วนกลางขนาดใหญ่',
          'https://placehold.co/600x400?text=Property+24',
          ARRAY[
            'https://placehold.co/800x600?text=Property+24+-+1',
            'https://placehold.co/800x600?text=Property+24+-+2',
            'https://placehold.co/800x600?text=Property+24+-+3'
          ],
          '250 Rama 9 Road', 'Huai Khwang', 'Bang Kapi', '10310', 21000.0),

        ('House near International School',
          'บ้านเดี่ยวใกล้โรงเรียนนานาชาติ เหมาะสำหรับครอบครัวชาวต่างชาติ',
          'https://placehold.co/600x400?text=Property+25',
          ARRAY[
            'https://placehold.co/800x600?text=Property+25+-+1',
            'https://placehold.co/800x600?text=Property+25+-+2',
            'https://placehold.co/800x600?text=Property+25+-+3'
          ],
          '888 Sukhumvit 71', 'Watthana', 'Khlong Tan Nuea', '10110', 30000.0),

        ('Lake View Villa',
          'วิลล่าวิวทะเลสาบ บรรยากาศเงียบสงบที่เชียงใหม่',
          'https://placehold.co/600x400?text=Property+26',
          ARRAY[
            'https://placehold.co/800x600?text=Property+26+-+1',
            'https://placehold.co/800x600?text=Property+26+-+2',
            'https://placehold.co/800x600?text=Property+26+-+3'
          ],
          '60 Lake Road', 'Mueang Chiang Mai', 'Mae Hia', '50100', 32000.0),

        ('Compact Studio for Expat',
          'สตูดิโอขนาดเล็กเหมาะสำหรับชาวต่างชาติ อยู่ในย่านยอดนิยม',
          'https://placehold.co/600x400?text=Property+27',
          ARRAY[
            'https://placehold.co/800x600?text=Property+27+-+1',
            'https://placehold.co/800x600?text=Property+27+-+2',
            'https://placehold.co/800x600?text=Property+27+-+3'
          ],
          '55 Sukhumvit 11', 'Watthana', 'Khlong Toei Nuea', '10110', 10500.0),

        ('Serviced Condo near Airport',
          'คอนโดเซอร์วิส ใกล้สนามบินสุวรรณภูมิ มีบริการ shuttle bus',
          'https://placehold.co/600x400?text=Property+28',
          ARRAY[
            'https://placehold.co/800x600?text=Property+28+-+1',
            'https://placehold.co/800x600?text=Property+28+-+2',
            'https://placehold.co/800x600?text=Property+28+-+3'
          ],
          '999 Lat Krabang Road', 'Lat Krabang', 'Lat Krabang', '10520', 18000.0),

        ('Farmhouse Style Home',
          'บ้านสไตล์ฟาร์มเฮาส์ บรรยากาศชานเมืองเชียงใหม่',
          'https://placehold.co/600x400?text=Property+29',
          ARRAY[
            'https://placehold.co/800x600?text=Property+29+-+1',
            'https://placehold.co/800x600?text=Property+29+-+2',
            'https://placehold.co/800x600?text=Property+29+-+3'
          ],
          '45 Country Road', 'Hang Dong', 'Hang Dong', '50230', 15000.0),

        ('High-End Condo with Facilities',
          'คอนโดหรูพร้อมสิ่งอำนวยความสะดวกครบ ฟิตเนส สระว่ายน้ำ ซาวน่า',
          'https://placehold.co/600x400?text=Property+30',
          ARRAY[
            'https://placehold.co/800x600?text=Property+30+-+1',
            'https://placehold.co/800x600?text=Property+30+-+2',
            'https://placehold.co/800x600?text=Property+30+-+3'
          ],
          '555 Asoke-Dindaeng Road', 'Din Daeng', 'Din Daeng', '10400', 40000.0);
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX IF EXISTS idx_favorite_properties_property_id;`,
    );
    await queryRunner.query(`DROP INDEX IF EXISTS idx_properties_created_at;`);
    await queryRunner.query(`DROP INDEX IF EXISTS idx_properties_price;`);
    await queryRunner.query(`DROP INDEX IF EXISTS idx_users_created_at;`);
    await queryRunner.query(`DROP INDEX IF EXISTS idx_properties_district;`);
    await queryRunner.query(
      `DROP INDEX IF EXISTS idx_properties_sub_district;`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS idx_properties_district_price;`,
    );

    await queryRunner.query(`DROP TABLE IF EXISTS favorite_properties;`);
    await queryRunner.query(`DROP TABLE IF EXISTS properties;`);
    await queryRunner.query(`DROP TABLE IF EXISTS users;`);
  }
}
