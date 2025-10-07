# Database Seeds ve SQL Dosyaları

Bu dokümantasyon, NestJS API projesi için veritabanına veri yükleme işlemlerini açıklar.

## 📁 SQL Dosyaları

### 1. **seed_data.sql** - Temel Veri Seti
- **İçerik**: 1 admin + 10 kullanıcı + 15 ürün
- **Amaç**: Temel test verileri
- **Boyut**: Küçük (31 kayıt)

### 2. **orders_data.sql** - Sipariş Verileri
- **İçerik**: 5 sipariş + 6 sipariş kalemi
- **Amaç**: Orders modülü test verileri
- **Boyut**: Küçük (11 kayıt)

### 3. **additional_data.sql** - Ek Veriler
- **İçerik**: 20 kullanıcı + 10 ürün
- **Amaç**: Daha fazla test verisi
- **Boyut**: Orta (30 kayıt)

### 4. **large_dataset_working.sql** - Büyük Veri Seti
- **İçerik**: 1000 kullanıcı + 500 ürün + 2000 sipariş + 1619 sipariş kalemi
- **Amaç**: Performans testleri ve büyük veri seti testleri
- **Boyut**: Büyük (5119 kayıt)

## 🐳 Docker ile SQL Dosyalarını Çalıştırma

### Önkoşullar
```bash
# Docker Compose servislerinin çalışıyor olması gerekir
docker compose up -d
```

### SQL Dosyasını Veritabanına Yükleme

#### 1. Dosyayı Container'a Kopyalama
```bash
# SQL dosyasını PostgreSQL container'ına kopyala
docker compose cp <dosya_adi.sql> db:/tmp/<dosya_adi.sql>

# Örnek:
docker compose cp seed_data.sql db:/tmp/seed_data.sql
```

#### 2. SQL Dosyasını Çalıştırma
```bash
# PostgreSQL container'ında SQL dosyasını çalıştır
docker compose exec db psql -U postgres -d app -f /tmp/<dosya_adi.sql>

# Örnek:
docker compose exec db psql -U postgres -d app -f /tmp/seed_data.sql
```

### Tek Komutla Yükleme
```bash
# Dosyayı kopyala ve çalıştır
docker compose cp <dosya_adi.sql> db:/tmp/<dosya_adi.sql> && \
docker compose exec db psql -U postgres -d app -f /tmp/<dosya_adi.sql>
```

## 📊 Veri Yükleme Sırası

### Önerilen Sıra:
1. **seed_data.sql** - Temel veriler
2. **orders_data.sql** - Sipariş verileri
3. **additional_data.sql** - Ek veriler
4. **large_dataset_working.sql** - Büyük veri seti (isteğe bağlı)

### Tek Komutla Tüm Verileri Yükleme:
```bash
# Tüm veri setlerini sırayla yükle
docker compose cp seed_data.sql db:/tmp/seed_data.sql && \
docker compose exec db psql -U postgres -d app -f /tmp/seed_data.sql && \
docker compose cp orders_data.sql db:/tmp/orders_data.sql && \
docker compose exec db psql -U postgres -d app -f /tmp/orders_data.sql && \
docker compose cp additional_data.sql db:/tmp/additional_data.sql && \
docker compose exec db psql -U postgres -d app -f /tmp/additional_data.sql && \
docker compose cp large_dataset_working.sql db:/tmp/large_dataset_working.sql && \
docker compose exec db psql -U postgres -d app -f /tmp/large_dataset_working.sql
```

## 🔍 Veri Kontrolü

### Veri Sayılarını Kontrol Etme:
```bash
docker compose exec db psql -U postgres -d app -c "
SELECT 'users' as table_name, count(*) as count FROM users 
UNION ALL 
SELECT 'products', count(*) FROM products 
UNION ALL 
SELECT 'orders', count(*) FROM orders 
UNION ALL 
SELECT 'order_items', count(*) FROM order_items;"
```

### Tabloları Listeleme:
```bash
docker compose exec db psql -U postgres -d app -c "\dt"
```

### Şemaları Listeleme:
```bash
docker compose exec db psql -U postgres -d app -c "\dn"
```

## 🧹 Veritabanını Temizleme

### Tüm Verileri Silme:
```bash
# Container'ları ve volume'ları durdur
docker compose down -v

# Yeniden başlat (temiz veritabanı)
docker compose up -d
```

### Sadece Verileri Silme (Tabloları Koruma):
```bash
docker compose exec db psql -U postgres -d app -c "
TRUNCATE TABLE order_items, orders, products, users RESTART IDENTITY CASCADE;"
```

## 🔑 Admin Kullanıcı Bilgileri

Tüm SQL dosyalarında aynı admin kullanıcı kullanılır:

- **Email**: admin@example.com
- **Password**: Admin1234!
- **Role**: ADMIN

## 📈 Veri Seti Detayları

### Temel Veri Seti (seed_data.sql)
- 1 admin kullanıcı
- 10 normal kullanıcı
- 15 ürün (çeşitli kategoriler)

### Büyük Veri Seti (large_dataset_working.sql)
- 1000 kullanıcı (rastgele email'ler)
- 500 ürün (20 farklı kategori)
- 2000 sipariş (4 farklı durum)
- 1619 sipariş kalemi (rastgele ürünler)

## 🚨 Önemli Notlar

1. **Sıralama**: Veri yükleme sırası önemlidir (users → products → orders → order_items)
2. **Çakışma**: SQL dosyaları `ON CONFLICT DO NOTHING` kullanır, tekrar çalıştırılabilir
3. **Performans**: Büyük veri seti yüklemesi birkaç dakika sürebilir
4. **Disk Alanı**: Büyük veri seti ~50MB disk alanı kullanır

## 🔧 Sorun Giderme

### Hata: "relation does not exist"
```bash
# Tabloların oluşturulduğundan emin olun
docker compose exec db psql -U postgres -d app -c "\dt"
```

### Hata: "permission denied"
```bash
# Container'ın çalıştığından emin olun
docker compose ps
```

### Hata: "connection refused"
```bash
# PostgreSQL'in hazır olduğundan emin olun
docker compose logs db
```
