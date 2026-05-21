'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const xlAreas = [
  {
    area: 'Area 1',
    cities: [
      'Jembrana', 'Buleleng', 'Kulon Progo', 'Yogyakarta', 'Sleman', 'Bantul', 'Gunungkidul',
      'Bandung', 'Kuningan', 'Purwakarta', 'Maluku Tenggara Barat', 'Kepulauan Aru', 'Tual',
      'Seram Bagian Barat', 'Maluku Tengah', 'Seram Bagian Timur', 'Ambon', 'Maluku Tenggara',
      'Maluku Barat Daya', 'Buru Selatan', 'Buru', 'Halmahera Barat', 'Halmahera Utara',
      'Kepulauan Sula', 'Halmahera Timur', 'Pulau Taliabu', 'Halmahera Selatan', 'Tidore Kepulauan',
      'Ternate', 'Halmahera Tengah', 'Pulau Morotai', 'Asmat', 'Jayapura', 'Mimika', 'Keerom',
      'Biak Numfor', 'Kepulauan Yapen', 'Boven Digoel', 'Merauke', 'Deiyai', 'Dogiyai',
      'Intan Jaya', 'Jayawijaya', 'Lanny Jaya', 'Mamberamo Raya', 'Mamberamo Tengah', 'Mappi',
      'Nabire', 'Nduga', 'Paniai', 'Pegunungan Bintang', 'Puncak', 'Puncak Jaya', 'Sarmi',
      'Supiori', 'Tolikara', 'Waropen', 'Yahukimo', 'Yalimo', 'Teluk Bintuni', 'Sorong Selatan',
      'Sorong', 'Teluk Wondama', 'Manokwari', 'Fak Fak', 'Kaimana', 'Manokwari Selatan',
      'Maybrat', 'Pegunungan Arfak', 'Raja Ampat', 'Tambrauw'
    ]
  },
  {
    area: 'Area 2',
    cities: [
      'Badung', 'Karangasem', 'Tabanan', 'Bangli', 'Gianyar', 'Klungkung', 'Denpasar',
      'Tangerang Selatan', 'Tangerang', 'Pandeglang', 'Lebak', 'Serang', 'Cilegon',
      'Jakarta Pusat', 'Jakarta Selatan', 'Jakarta Barat', 'Jakarta Timur', 'Jakarta Utara',
      'Bandung Barat', 'Cimahi', 'Cirebon', 'Indramayu', 'Subang', 'Tegal', 'Surakarta',
      'Brebes', 'Kebumen', 'Pemalang', 'Semarang', 'Probolinggo', 'Bangkalan', 'Sidoarjo',
      'Banyuwangi', 'Surabaya', 'Sampang', 'Pamekasan', 'Sumenep', 'Pacitan', 'Hulu Sungai Tengah',
      'Tapin', 'Hulu Sungai Utara', 'Tabalong', 'Banjarmasin', 'Banjar', 'Tanah Bumbu',
      'Banjarbaru', 'Hulu Sungai Selatan', 'Bangka Selatan', 'Pangkal Pinang', 'Belitung',
      'Belitung Timur', 'Batam', 'Aceh Barat Daya', 'Aceh Besar', 'Sabang', 'Gayo Lues',
      'Lombok Barat', 'Lombok Timur', 'Mataram', 'Lombok Tengah', 'Lombok Utara',
      'Sumbawa Barat', 'Sumbawa', 'Bima', 'Dompu', 'Pekanbaru', 'Mamuju Tengah',
      'Barru', 'Pare Pare', 'Pinrang', 'Konawe Kepulauan', 'Konawe Utara', 'Buton Utara',
      'Wakatobi', 'Kepulauan Mentawai', 'Karo', 'Medan', 'Dairi'
    ]
  },
  {
    area: 'Area 3',
    cities: [
      'Seluma', 'Kepulauan Seribu', 'Batanghari', 'Jambi', 'Tanjung Jabung Barat', 'Muaro Jambi',
      'Sarolangun', 'Bogor', 'Depok', 'Bekasi', 'Ciamis', 'Tasikmalaya', 'Majalengka',
      'Sumedang', 'Garut', 'Boyolali', 'Salatiga', 'Cilacap', 'Grobogan', 'Kendal', 'Rembang',
      'Lumajang', 'Balangan', 'Barito Kuala', 'Tanah Laut', 'Kotabaru', 'Kapuas', 'Pulang Pisau',
      'Palangkaraya', 'Bangka', 'Bangka Tengah', 'Bangka Barat', 'Karimun', 'Bintan',
      'Tanjung Pinang', 'Lampung Tengah', 'Pringsewu', 'Metro', 'Pesawaran', 'Lampung Selatan',
      'Bandar Lampung', 'Aceh Jaya', 'Aceh Selatan', 'Aceh Tenggara', 'Nagan Raya', 'Banda Aceh',
      'Kuantan Singingi', 'Pelalawan', 'Kampar', 'Siak', 'Dumai', 'Rokan Hilir', 'Indragiri Hulu',
      'Kepulauan Meranti', 'Bengkalis', 'Majene', 'Polewali Mandar', 'Mamuju Utara', 'Sinjai',
      'Enrekang', 'Sidenreng Rappang', 'Luwu Timur', 'Soppeng', 'Tana Toraja', 'Banggai Kepulauan',
      'Banggai Laut', 'Palu', 'Toli Toli', 'Tojo Una Una', 'Morowali', 'Morowali Utara',
      'Bau Bau', 'Muna', 'Buton Selatan', 'Buton Tengah', 'Muna Barat', 'Payakumbuh',
      'Padang Panjang', 'Sijunjung', 'Padang Pariaman', 'Padang', 'Solok Selatan',
      'Ogan Komering Ilir', 'Penukal Abab Lematang Ilir', 'Banyuasin', 'Palembang', 'Ogan Ilir',
      'Binjai', 'Tebing Tinggi', 'Serdang Bedagai', 'Langkat', 'Deli Serdang', 'Batu Bara',
      'Tanjung Balai', 'Asahan', 'Gunungsitoli', 'Nias Barat', 'Nias Selatan', 'Nias Utara'
    ]
  },
  {
    area: 'Area 4',
    cities: [
      'Bengkulu Selatan', 'Kaur', 'Lebong', 'Rejang Lebong', 'Bengkulu Tengah', 'Bengkulu Utara',
      'Kepahiang', 'Muko Muko', 'Pahuwato', 'Boalemo', 'Gorontalo', 'Gorontalo Utara',
      'Bone Bolango', 'Tanjung Jabung Timur', 'Kerinci', 'Bungo', 'Tebo', 'Merangin',
      'Sungai Penuh', 'Cianjur', 'Pangandaran', 'Karawang', 'Sukabumi', 'Pekalongan', 'Batang',
      'Purbalingga', 'Kudus', 'Sukoharjo', 'Klaten', 'Magelang', 'Banyumas', 'Temanggung',
      'Sragen', 'Banjarnegara', 'Karanganyar', 'Wonosobo', 'Jepara', 'Demak', 'Purworejo',
      'Blora', 'Wonogiri', 'Pati', 'Jombang', 'Blitar', 'Kediri', 'Lamongan', 'Ngawi',
      'Mojokerto', 'Magetan', 'Gresik', 'Tulungagung', 'Nganjuk', 'Pasuruan', 'Bojonegoro',
      'Madiun', 'Bondowoso', 'Tuban', 'Situbondo', 'Jember', 'Malang', 'Ponorogo', 'Batu',
      'Trenggalek', 'Sekadau', 'Kapuas Hulu', 'Sintang', 'Bengkayang', 'Melawi', 'Sambas',
      'Sanggau', 'Kubu Raya', 'Pontianak', 'Kayong Utara', 'Landak', 'Mempawah', 'Singkawang',
      'Ketapang', 'Seruyan', 'Kotawaringin Barat', 'Katingan', 'Kotawaringin Timur', 'Sukamara',
      'Lamandau', 'Murung Raya', 'Barito Timur', 'Barito Utara', 'Barito Selatan', 'Gunung Mas',
      'Penajam Paser Utara', 'Balikpapan', 'Paser', 'Kutai Kartanegara', 'Samarinda', 'Bontang',
      'Berau', 'Kutai Timur', 'Kutai Barat', 'Mahakam Ulu', 'Tana Tidung', 'Malinau', 'Bulungan',
      'Tarakan', 'Nunukan', 'Lingga', 'Kepulauan Anambas', 'Natuna', 'Lampung Barat',
      'Lampung Timur', 'Tulang Bawang Barat', 'Way Kanan', 'Tulang Bawang', 'Tanggamus',
      'Pesisir Barat', 'Lampung Utara', 'Mesuji', 'Aceh Barat', 'Aceh Singkil', 'Aceh Tamiang',
      'Aceh Tengah', 'Subulussalam', 'Bener Meriah', 'Aceh Utara', 'Lhokseumawe', 'Pidie',
      'Aceh Timur', 'Simeulue', 'Langsa', 'Bireuen', 'Pidie Jaya', 'Alor', 'Kupang', 'Malaka',
      'Manggarai Barat', 'Timor Tengah Selatan', 'Belu', 'Sikka', 'Timor Tengah Utara',
      'Lembata', 'Manggarai Timur', 'Ende', 'Sumba Barat Daya', 'Rote Ndao', 'Nagekeo',
      'Flores Timur', 'Ngada', 'Sumba Tengah', 'Manggarai', 'Sumba Barat', 'Sumba Timur',
      'Sabu Raijua', 'Rokan Hulu', 'Indragiri Hilir', 'Mamuju', 'Mamasa', 'Kepulauan Selayar',
      'Takalar', 'Jeneponto', 'Bulukumba', 'Pangkajene Kepulauan', 'Makassar', 'Gowa', 'Maros',
      'Bone', 'Wajo', 'Luwu', 'Luwu Utara', 'Palopo', 'Toraja Utara', 'Banggai', 'Parigi Moutong',
      'Donggala', 'Sigi', 'Poso', 'Buol', 'Kolaka', 'Kolaka Utara', 'Konawe', 'Konawe Selatan',
      'Kendari', 'Kolaka Timur', 'Buton', 'Bombana', 'Bolaang Mongondow',
      'Bolaang Mongondow Selatan', 'Kotamobagu', 'Minahasa Selatan', 'Bolaang Mongondow Timur',
      'Minahasa Tenggara', 'Bolaang Mongondow Utara', 'Tomohon', 'Minahasa', 'Manado',
      'Minahasa Utara', 'Bitung', 'Kepulauan Sangihe', 'Kepulauan Talaud',
      'Siau Tagulandang Biaro', 'Pasaman Barat', 'Pasaman', 'Lima Puluh Kota', 'Tanah Datar',
      'Dharmasraya', 'Solok', 'Agam', 'Bukittinggi', 'Pariaman', 'Sawahlunto', 'Pesisir Selatan',
      'Ogan Komering Ulu Timur', 'Ogan Komering Ulu Selatan', 'Ogan Komering Ulu', 'Musi Rawas',
      'Musi Rawas Utara', 'Empat Lawang', 'Pagar Alam', 'Lubuk Linggau', 'Musi Banyuasin',
      'Muara Enim', 'Lahat', 'Prabumulih', 'Pakpak Bharat', 'Mandailing Natal', 'Padang Lawas',
      'Labuhanbatu Utara', 'Padangsidimpuan', 'Tapanuli Selatan', 'Labuhanbatu Selatan',
      'Labuhanbatu', 'Tapanuli Utara', 'Padang Lawas Utara', 'Humbang Hasundutan', 'Simalungun',
      'Toba Samosir', 'Pematangsiantar', 'Tapanuli Tengah', 'Samosir', 'Sibolga', 'Nias'
    ]
  }
];

export function CekAreaXl() {
  const [search, setSearch] = useState('');
  
  const searchResult = search.trim().length > 2 
    ? xlAreas.find(a => a.cities.some(c => c.toLowerCase().includes(search.toLowerCase())))
    : null;

  return (
    <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 my-6">
      <h3 className="font-semibold text-blue-900 mb-2">Cek Area XL / AXIS</h3>
      <p className="text-sm text-blue-700 mb-4">Ketikkan nama kota atau kabupaten Anda untuk mengetahui area mana Anda berada.</p>
      
      <div className="relative mb-4">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cth: Bandung, Jakarta Selatan..."
          className="w-full pl-10 pr-4 py-2 bg-white border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-400" />
      </div>

      <AnimatePresence>
        {search.trim().length > 2 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            {searchResult ? (
              <div className="bg-green-50 border border-green-200 text-green-800 p-3 rounded-lg text-sm mt-3">
                <span className="font-semibold">{search}</span> termasuk dalam <strong className="text-green-900 font-bold">{searchResult.area}</strong>.
              </div>
            ) : (
              <div className="text-red-500 text-sm p-2 mt-3">
                Area tidak ditemukan. Silakan cek penulisan atau coba kata kunci lain.
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
