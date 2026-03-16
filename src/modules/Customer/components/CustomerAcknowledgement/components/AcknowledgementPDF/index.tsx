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
        padding: 36,
        fontSize: 10,
        fontFamily: "Helvetica",
        lineHeight: 1.2,
    },
    header: {
        marginBottom: 16,
        alignItems: "flex-start",
    },
    logo: {
        width: 140,
        marginBottom: 8,
    },
    title: {
        fontSize: 14,
        fontWeight: "bold",
        color: "#1a1a1a",
        marginBottom: 2,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: "bold",
        marginBottom: 8,
        color: "#1a1a1a",
    },
    section: {
        marginBottom: 20,
        marginTop: 8,
    },
    listItem: {
        marginBottom: 4,
        lineHeight: 1.3,
        paddingLeft: 16,
        flexDirection: "row",
    },
    listNumber: {
        width: 16,
        flexShrink: 0,
    },
    listText: {
        flex: 1,
    },
    accountOwnerSection: {
        alignItems: "center",
        marginBottom: 16,
        marginTop: 4,
    },
    accountOwnerTitle: {
        fontSize: 12,
        fontWeight: "bold",
        marginBottom: 4,
        color: "#1a1a1a",
        textAlign: "center",
    },
    accountTypeName: {
        fontSize: 10,
        marginBottom: 6,
        color: "#1a1a1a",
        textAlign: "center",
    },
    accountDescription: {
        fontSize: 9,
        color: "#6B7280",
        textAlign: "center",
        marginBottom: 2,
        maxWidth: 450,
        lineHeight: 1.3,
    },
    table: {
        width: "75%",
        marginHorizontal: "auto",
        marginBottom: 20,
        marginTop: 8,
        borderRadius: 6,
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
        width: "40%",
        paddingVertical: 6,
        paddingHorizontal: 12,
        color: "#6B7280",
        fontSize: 9,
    },
    tableCellValue: {
        width: "60%",
        paddingVertical: 6,
        paddingHorizontal: 12,
        textAlign: "right",
        color: "#1F2937",
        fontSize: 9,
        fontWeight: 500,
    },
    agreementSection: {
        marginBottom: 20,
        marginTop: 16,
    },
    agreementIntro: {
        textAlign: "center",
        marginTop: 16,
        marginBottom: 16,
        color: "#374151",
        fontSize: 10,
        lineHeight: 1.3,
    },
    signatureSection: {
        alignItems: "center",
        marginTop: 16,
    },
    signatureLine: {
        width: 240,
        borderBottomWidth: 1,
        borderBottomColor: "#9CA3AF",
        borderBottomStyle: "solid",
        marginBottom: 4,
        paddingBottom: 4,
        textAlign: "center",
        fontSize: 11,
        color: "#1F2937",
    },
    signatureInfo: {
        fontSize: 8,
        color: "#6B7280",
        textAlign: "center",
        marginBottom: 1,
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

                <View wrap={false}>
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
                </View>

                <View style={styles.section} wrap={false}>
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
