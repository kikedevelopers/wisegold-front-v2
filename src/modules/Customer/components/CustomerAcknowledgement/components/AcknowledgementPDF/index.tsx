import {
    Document,
    Page,
    Text,
    View,
    StyleSheet,
    Image,
} from "@react-pdf/renderer"
import type { AcknowledgementPDFData } from "./types"

const styles = StyleSheet.create({
    page: {
        padding: 48,
        fontSize: 11,
        fontFamily: "Helvetica",
        lineHeight: 1.4,
    },
    header: {
        marginBottom: 24,
        alignItems: "flex-start",
    },
    logo: {
        width: 160,
        marginBottom: 12,
    },
    title: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#1a1a1a",
        marginBottom: 4,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: "bold",
        marginBottom: 12,
        color: "#1a1a1a",
    },
    section: {
        marginBottom: 24,
    },
    listItem: {
        marginBottom: 8,
        lineHeight: 1.6,
        paddingLeft: 20,
        flexDirection: "row",
    },
    listNumber: {
        width: 20,
        flexShrink: 0,
    },
    listText: {
        flex: 1,
    },
    accountOwnerSection: {
        alignItems: "center",
        marginBottom: 24,
        marginTop: 8,
    },
    accountOwnerTitle: {
        fontSize: 14,
        fontWeight: "bold",
        marginBottom: 6,
        color: "#1a1a1a",
        textAlign: "center",
    },
    accountTypeName: {
        fontSize: 11,
        marginBottom: 10,
        color: "#1a1a1a",
        textAlign: "center",
    },
    accountDescription: {
        fontSize: 10,
        color: "#6B7280",
        textAlign: "center",
        marginBottom: 4,
        maxWidth: 450,
        lineHeight: 1.5,
    },
    table: {
        width: "85%",
        marginHorizontal: "auto",
        marginBottom: 28,
        marginTop: 8,
        borderRadius: 8,
        overflow: "hidden",
        backgroundColor: "#F5F5F8",
    },
    tableRow: {
        flexDirection: "row",
        borderBottomWidth: 1,
        borderBottomColor: "#E5E7EB",
        borderBottomStyle: "solid",
    },
    tableRowLast: {
        borderBottomWidth: 0,
    },
    tableCellLabel: {
        width: "42%",
        paddingVertical: 10,
        paddingHorizontal: 16,
        color: "#6B7280",
        fontSize: 10,
    },
    tableCellValue: {
        width: "58%",
        paddingVertical: 10,
        paddingHorizontal: 16,
        textAlign: "right",
        color: "#1F2937",
        fontSize: 10,
        fontWeight: 500,
    },
    agreementIntro: {
        textAlign: "center",
        marginBottom: 24,
        color: "#374151",
        fontSize: 11,
        lineHeight: 1.5,
    },
    signatureSection: {
        alignItems: "center",
        marginTop: 32,
    },
    signatureLine: {
        width: 280,
        borderBottomWidth: 1,
        borderBottomColor: "#9CA3AF",
        borderBottomStyle: "solid",
        marginBottom: 8,
        paddingBottom: 6,
        textAlign: "center",
        fontSize: 13,
        color: "#1F2937",
    },
    signatureInfo: {
        fontSize: 9,
        color: "#6B7280",
        textAlign: "center",
        marginBottom: 2,
    },
})

interface AcknowledgementPDFProps {
    data: AcknowledgementPDFData
}

const AcknowledgementPDF = ({ data }: AcknowledgementPDFProps) => {
    return (
        <Document>
            <Page size="A4" style={styles.page}>
                <View style={styles.header}>
                    {data.logoUrl && (
                        <Image src={data.logoUrl} style={styles.logo} />
                    )}
                    <Text style={styles.title}>Customer Acknowledgement</Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>
                        Customer herein Acknowledges that:
                    </Text>
                    {data.statements.map((statement, index) => (
                        <View key={index} style={styles.listItem}>
                            <Text style={styles.listNumber}>{index + 1}.</Text>
                            <Text style={styles.listText}>{statement}</Text>
                        </View>
                    ))}
                </View>

                <View style={styles.accountOwnerSection}>
                    <Text style={styles.accountOwnerTitle}>Account Owner</Text>
                    <Text style={styles.accountTypeName}>
                        {data.accountTypeLongName}
                    </Text>
                    {data.accountTypeDescription.map((line, index) => (
                        <Text key={index} style={styles.accountDescription}>
                            {line}
                        </Text>
                    ))}
                </View>

                <View style={styles.table}>
                    <View style={styles.tableRow}>
                        <Text style={styles.tableCellLabel}>Full Name</Text>
                        <Text style={styles.tableCellValue}>
                            {data.clientInfo.full_name}
                        </Text>
                    </View>
                    <View style={styles.tableRow}>
                        <Text style={styles.tableCellLabel}>Email</Text>
                        <Text style={styles.tableCellValue}>
                            {data.clientInfo.email}
                        </Text>
                    </View>
                    <View style={styles.tableRow}>
                        <Text style={styles.tableCellLabel}>Phone Number</Text>
                        <Text style={styles.tableCellValue}>
                            {data.clientInfo.phone_number}
                        </Text>
                    </View>
                    <View style={styles.tableRow}>
                        <Text style={styles.tableCellLabel}>Country Resident</Text>
                        <Text style={styles.tableCellValue}>
                            {data.clientInfo.country_resident}
                        </Text>
                    </View>
                    <View style={styles.tableRow}>
                        <Text style={styles.tableCellLabel}>State / Province</Text>
                        <Text style={styles.tableCellValue}>
                            {data.clientInfo.state_province}
                        </Text>
                    </View>
                    <View style={styles.tableRow}>
                        <Text style={styles.tableCellLabel}>City</Text>
                        <Text style={styles.tableCellValue}>
                            {data.clientInfo.city}
                        </Text>
                    </View>
                    <View style={styles.tableRow}>
                        <Text style={styles.tableCellLabel}>Address</Text>
                        <Text style={styles.tableCellValue}>
                            {data.clientInfo.address}
                        </Text>
                    </View>
                    <View style={[styles.tableRow, styles.tableRowLast]}>
                        <Text style={styles.tableCellLabel}>Zip Code</Text>
                        <Text style={styles.tableCellValue}>
                            {data.clientInfo.zip_code}
                        </Text>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>
                        By submitting this document electronically, you are:
                    </Text>
                    {data.agreements.map((agreement, index) => (
                        <View key={index} style={styles.listItem}>
                            <Text style={styles.listNumber}>{index + 1}.</Text>
                            <Text style={styles.listText}>{agreement}</Text>
                        </View>
                    ))}
                </View>

                <Text style={styles.agreementIntro}>
                    In order to complete and submit this document, you must
                    acknowledge your agreement to the terms above:
                </Text>

                <View style={styles.signatureSection}>
                    <Text style={styles.signatureLine}>
                        {data.signature.name}
                    </Text>
                    <Text style={styles.signatureInfo}>
                        {data.signature.ip_address}
                    </Text>
                    <Text style={styles.signatureInfo}>
                        {data.signature.timestamp}
                    </Text>
                </View>
            </Page>
        </Document>
    )
}

export default AcknowledgementPDF
