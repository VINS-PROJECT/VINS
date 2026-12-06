"use client";

import {
  Page,
  Text,
  View,
  Image as PDFImage,
  Document,
  StyleSheet,
  PDFDownloadLink,
  PDFViewer,
} from "@react-pdf/renderer";

import { FileDown, LoaderCircle } from "lucide-react";

/* ========================================
   CONFIGURATION
======================================== */

const SITE_NAME = "VINS Portfolio 2027";
const FILE_NAME = "VINS_CV_Preview.pdf";

/* ========================================
   PDF STYLES
======================================== */

const styles = StyleSheet.create({
  page: {
    backgroundColor: "#FFFFFF",
    padding: 35,
    fontFamily: "Helvetica",
    color: "#171717",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
    borderBottom: "2pt solid #EAB865",
    paddingBottom: 15,
  },

  profilePic: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 15,
    objectFit: "cover",
  },

  headerText: {
    flexGrow: 1,
  },

  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#171717",
  },

  email: {
    fontSize: 11,
    marginTop: 4,
    color: "#666666",
  },

  section: {
    marginBottom: 16,
    paddingBottom: 8,
  },

  sectionTitle: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#171717",
    marginBottom: 8,
  },

  text: {
    fontSize: 11,
    lineHeight: 1.4,
  },

  listItem: {
    marginLeft: 10,
    fontSize: 11,
    marginBottom: 3,
    lineHeight: 1.4,
  },

  item: {
    marginBottom: 10,
  },

  itemTitle: {
    fontSize: 11,
    fontWeight: "bold",
    marginBottom: 3,
  },

  footer: {
    marginTop: 30,
    textAlign: "center",
    fontSize: 9,
    color: "#666666",
  },

  closing: {
    marginTop: 30,
    alignItems: "flex-end",
  },

  closingName: {
    fontSize: 11,
    fontWeight: "bold",
    marginTop: 20,
  },
});

/* ========================================
   PDF DOCUMENT
======================================== */

function PratayangDocument({
  identitas,
  pendidikan,
  pengalaman,
  keahlian,
  bahasa,
  penghargaan,
}) {
  return (
    <Document
      title="CV Preview"
      subject="Curriculum Vitae Preview"
      creator={SITE_NAME}
      language="id"
    >
      {/* ========================================
          PAGE 1
      ======================================== */}

      <Page size="A4" style={styles.page}>
        {/* HEADER */}

        <View style={styles.header}>
          {identitas.foto && (
            <PDFImage
              src={identitas.foto}
              style={styles.profilePic}
            />
          )}

          <View style={styles.headerText}>
            <Text style={styles.name}>
              {identitas.nama}
            </Text>

            <Text style={styles.email}>
              {identitas.email}
            </Text>

            <Text style={styles.email}>
              {identitas.domisili}
            </Text>
          </View>
        </View>

        {/* IDENTITAS */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            I. Identitas Diri
          </Text>

          <Text style={styles.text}>
            Nama Lengkap: {identitas.nama}
          </Text>

          <Text style={styles.text}>
            Email: {identitas.email}
          </Text>

          <Text style={styles.text}>
            Domisili: {identitas.domisili}
          </Text>

          <Text style={styles.text}>
            Bahasa: {bahasa.join(", ")}
          </Text>
        </View>

        {/* PENDIDIKAN */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            II. Pendidikan
          </Text>

          {pendidikan.map((item, index) => (
            <View key={index} style={styles.item}>
              <Text style={styles.itemTitle}>
                {item.jenjang}
              </Text>

              <Text style={styles.text}>
                {item.institusi}
              </Text>

              <Text style={styles.text}>
                {item.tahunMulai} - {item.tahunSelesai}
              </Text>

              {item.ipk && (
                <Text style={styles.text}>
                  IPK: {item.ipk}
                </Text>
              )}
            </View>
          ))}
        </View>

        {/* KEAHLIAN */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            III. Keahlian
          </Text>

          {keahlian.map((item, index) => (
            <Text key={index} style={styles.listItem}>
              • {item}
            </Text>
          ))}
        </View>

        {/* CLOSING */}

        <View style={styles.closing}>
          <Text style={styles.text}>
            {identitas.domisili}
          </Text>

          <Text style={styles.closingName}>
            {identitas.nama}
          </Text>
        </View>
      </Page>

      {/* ========================================
          PAGE 2
      ======================================== */}

      <Page size="A4" style={styles.page}>
        {/* PENGALAMAN */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            IV. Pengalaman Kerja & Organisasi
          </Text>

          {pengalaman.map((item, index) => (
            <View key={index} style={styles.item}>
              <Text style={styles.itemTitle}>
                {item.nama}
              </Text>

              <Text style={styles.text}>
                {item.posisi}
              </Text>

              <Text style={styles.text}>
                {item.tahunMulai} - {item.tahunSelesai}
              </Text>

              <Text style={styles.text}>
                {item.deskripsi}
              </Text>
            </View>
          ))}
        </View>

        {/* PENGHARGAAN */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            V. Penghargaan & Sertifikasi
          </Text>

          {penghargaan.map((item, index) => (
            <View key={index} style={styles.item}>
              <Text style={styles.itemTitle}>
                {item.nama}
              </Text>

              <Text style={styles.text}>
                Lembaga: {item.lembaga}
              </Text>

              <Text style={styles.text}>
                Tahun: {item.tahun}
              </Text>

              <Text style={styles.text}>
                {item.keterangan}
              </Text>
            </View>
          ))}
        </View>

        {/* FOOTER */}

        <Text style={styles.footer}>
          Generated by {SITE_NAME}
        </Text>

        <Text style={styles.footer}>
          Sample document for demonstration purposes.
        </Text>
      </Page>
    </Document>
  );
}

/* ========================================
   SAMPLE DATA
======================================== */

const identitas = {
  nama: "Kevin Simorangkir",
  email: "example@example.com",
  domisili: "Indonesia",
  foto: "/avatar.jpg",
};

const pendidikan = [
  {
    jenjang: "Sarjana (S1) Informatika",
    institusi: "Institut Teknologi Sumatera",
    tahunMulai: "2021",
    tahunSelesai: "2025",
    ipk: "",
  },
];

const keahlian = [
  "React.js & Next.js",
  "Tailwind CSS",
  "UI/UX Design (Figma)",
  "Data Analysis",
  "Node.js",
  "Git & Deployment",
];

const bahasa = [
  "Bahasa Indonesia",
  "Bahasa Inggris",
];

const pengalaman = [
  {
    nama: "Example Company",
    posisi: "Frontend Developer",
    tahunMulai: "2024",
    tahunSelesai: "2025",
    deskripsi:
      "Mengembangkan antarmuka website yang responsif dan fungsional.",
  },
  {
    nama: "Example Organization",
    posisi: "Creative Designer",
    tahunMulai: "2023",
    tahunSelesai: "2024",
    deskripsi:
      "Mengembangkan desain visual dan media publikasi digital.",
  },
];

const penghargaan = [
  {
    nama: "Example Certification",
    lembaga: "Example Institution",
    tahun: "2025",
    keterangan:
      "Contoh informasi sertifikasi untuk demonstrasi dokumen.",
  },
];

/* ========================================
   DOCUMENT INSTANCE
======================================== */

const cvDocument = (
  <PratayangDocument
    identitas={identitas}
    pendidikan={pendidikan}
    pengalaman={pengalaman}
    keahlian={keahlian}
    bahasa={bahasa}
    penghargaan={penghargaan}
  />
);

/* ========================================
   MAIN COMPONENT
======================================== */

export default function PratayangCVPage() {
  return (
    <section className="bg-white py-8 md:py-12">
      <div className="container-main">

        {/* HEADER */}

        <div className="mb-6">
          <h1 className="heading-lg text-neutral-900">
            Curriculum Vitae Preview
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            Preview and download a sample curriculum
            vitae in PDF format.
          </p>
        </div>

        {/* PDF VIEWER */}

        <div
          className="
            h-[75vh]
            min-h-[400px]
            w-full
            overflow-hidden
            rounded-xl
            border
            border-neutral-200
            bg-neutral-50
          "
        >
          <PDFViewer
            width="100%"
            height="100%"
            title="Curriculum Vitae Preview"
            showToolbar={true}
          >
            {cvDocument}
          </PDFViewer>
        </div>

        {/* ACTION */}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <PDFDownloadLink
            document={cvDocument}
            fileName={FILE_NAME}
            className="
              btn
              btn-primary
              inline-flex
              items-center
              justify-center
              gap-2
            "
          >
            {({ loading, error }) => {
              if (error) {
                return "PDF unavailable";
              }

              return (
                <>
                  {loading ? (
                    <LoaderCircle
                      size={18}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <FileDown
                      size={18}
                      aria-hidden="true"
                    />
                  )}

                  {loading
                    ? "Preparing PDF..."
                    : "Download PDF"}
                </>
              );
            }}
          </PDFDownloadLink>
        </div>

      </div>
    </section>
  );
}