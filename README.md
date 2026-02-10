# Task Management API

## Açıklama:
- Task Management API, Node.js ve Express.js kullanılarak geliştirilmiş basit bir RESTful API’dir.
- Uygulama; görev ekleme, listeleme, güncelleme ve silme işlemlerini in-memory (bellek içi) bir yapı üzerinden gerçekleştirmektedir.
- Bu proje, veritabanı karmaşıklığına girmeden backend temel prensiplerini, REST yaklaşımını ve temiz kod yapısını göstermek amacıyla hazırlanmıştır.

## Özellikler:
- Yeni görev oluşturma
- Tüm görevleri listeleme
- ID’ye göre görev getirme
- Görev güncelleme (completed / title)
- Görev silme
- Basit doğrulama (validation) ve hata yönetimi
- Otomatik ID ve oluşturulma tarihi

## Endpoint’ler:
### POST /tasks
Yeni bir görev oluşturur.

İstek Gövdesi:
```json
{
  "title": "Görev başlığı"
}
```
**Yanıtlar**
- 201 Created – Oluşturulan görev
- 400 Bad Request – Title alanı eksikse

### GET /tasks
Tüm görevleri listeler.
Yanıt
200 OK – Görev listesi

### GET /tasks/:id
ID’ye göre tek bir görevi getirir.
**Yanıtlar**
- 200 OK – Görev bulundu
- 404 Not Found – Görev bulunamadı

### PUT /tasks/:id
Görev başlığını veya tamamlanma durumunu günceller.

İstek Gövdesi:
```json
{
  "title": "Görev başlığı"
}
```
**Yanıtlar**
- 200 OK – Güncellenmiş görev
- 400 Bad Request – Geçersiz veri
- 404 Not Found – Görev bulunamadı

### DELETE /tasks/:id
ID’ye göre görev siler.
**Yanıtlar**
- 200 OK – Görev başarıyla silindi
- 404 Not Found – Görev bulunamadı

## Task Veri Yapısı:
{
  "id": 1,
  "title": "Örnek görev",
  "completed": false,
  "createdAt": "2026-02-10T20:12:19.962Z"
}

## Projeyi Çalıştırma:
- Repository’i klonlayın
- Bağımlılıkları yükleyin:
- npm install
- Sunucuyu başlatın:
- node src/app.js
- Uygulama şu adreste çalışır:
http://localhost:3000

## Alınan Kararlar:
- Veritabanı yerine in-memory array kullanıldı
- RESTful API prensiplerine uygun endpoint yapısı tercih edildi
- Basit ama okunabilir bir klasör yapısı oluşturuldu

## AI Kullanımı (Copilot)
- Proje iskeleti ve klasör yapısı oluşturulurken AI araçlarından yararlanıldı
- Endpoint’lerdeki validation ve hata senaryoları AI desteğiyle gözden geçirildi
- Nihai kod yapısı ve kararlar manuel olarak düzenlendi
