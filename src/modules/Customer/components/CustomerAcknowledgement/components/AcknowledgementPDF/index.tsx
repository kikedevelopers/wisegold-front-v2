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
        padding: 40,
        fontSize: 10,
        fontFamily: "Helvetica",
    },
    header: {
        marginBottom: 20,
    },
    logo: {
        width: 120,
        marginBottom: 8,
    },
    title: {
        fontSize: 12,
        fontWeight: "bold",
        marginBottom: 4,
    },
    sectionTitle: {
        fontSize: 11,
        fontWeight: "bold",
        marginBottom: 10,
    },
    section: {
        marginBottom: 20,
    },
    listItem: {
        marginBottom: 6,
        lineHeight: 1.5,
        paddingLeft: 15,
    },
    listNumber: {
        position: "absolute",
        left: 0,
    },
    accountOwnerSection: {
        alignItems: "center",
        marginBottom: 20,
    },
    accountOwnerTitle: {
        fontSize: 11,
        fontWeight: "bold",
        marginBottom: 4,
    },
    accountTypeName: {
        fontSize: 10,
        marginBottom: 8,
    },
    accountDescription: {
        fontSize: 9,
        color: "#666",
        textAlign: "center",
        marginBottom: 4,
        maxWidth: 400,
    },
    table: {
        width: "70%",
        marginHorizontal: "auto",
        marginBottom: 20,
    },
    tableRow: {
        flexDirection: "row",
        borderBottomWidth: 1,
        borderBottomColor: "#ddd",
        borderBottomStyle: "solid",
    },
    tableRowFirst: {
        borderTopWidth: 1,
        borderTopColor: "#ddd",
        borderTopStyle: "solid",
    },
    tableCellLabel: {
        width: "35%",
        padding: 8,
        fontWeight: "bold",
        borderLeftWidth: 1,
        borderLeftColor: "#ddd",
        borderLeftStyle: "solid",
        backgroundColor: "#f9f9f9",
    },
    tableCellValue: {
        width: "65%",
        padding: 8,
        borderLeftWidth: 1,
        borderLeftColor: "#ddd",
        borderLeftStyle: "solid",
        borderRightWidth: 1,
        borderRightColor: "#ddd",
        borderRightStyle: "solid",
    },
    agreementIntro: {
        textAlign: "center",
        marginBottom: 20,
        color: "#333",
    },
    signatureSection: {
        alignItems: "center",
        marginTop: 30,
    },
    signatureLine: {
        width: 250,
        borderBottomWidth: 1,
        borderBottomColor: "#1976d2",
        borderBottomStyle: "solid",
        marginBottom: 8,
        paddingBottom: 4,
        textAlign: "center",
        fontStyle: "italic",
        fontSize: 12,
    },
    signatureInfo: {
        fontSize: 8,
        color: "#666",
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
                            <Text>{statement}</Text>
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
                    <View style={[styles.tableRow, styles.tableRowFirst]}>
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
                    <View style={styles.tableRow}>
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
                            <Text>{agreement}</Text>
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
