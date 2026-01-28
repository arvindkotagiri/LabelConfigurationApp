import { useCallback, useEffect, useMemo, useState } from "react";

import {
  Bar,
  Button,
  Card,
  CardHeader,
  Label,
  Select,
  Option,
  Text,
  Title,
  MessageStrip,
  BusyIndicator,
} from "@ui5/webcomponents-react";

import "@ui5/webcomponents-icons/dist/play.js";
import "@ui5/webcomponents-icons/dist/refresh.js";
import "@ui5/webcomponents-icons/dist/decline.js";
import "@ui5/webcomponents-icons/dist/copy.js";

import {
  determineLabels,
  getCustomers,
  getPlants,
  getWarehouses,
  getProcessTypes,
  // OPTIONAL: only keep if you implemented these endpoints
  getCompanyCodes,
  getSalesOrgs,
  getShippingPoints,
} from "../lib/api";

type RefItem = { id: string; name: string; description?: string };

type InputData = {
  customer: string;
  plant: string;
  warehouse: string;
  process_type: string;
  company_code: string;
  sales_organization: string;
  shipping_point: string;
};

type DeterminationResult = {
  match_count: number;
  labels: Array<{
    label_name: string;
    label_id: string;
    number_of_labels: number;
    priority: number;
  }>;
};

export function DeterminationTest() {
  const [loading, setLoading] = useState(false);
  const [copyDone, setCopyDone] = useState(false);

  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [result, setResult] = useState<DeterminationResult | null>(null);

  const [inputData, setInputData] = useState<InputData>({
    customer: "",
    plant: "",
    warehouse: "",
    process_type: "",
    company_code: "",
    sales_organization: "",
    shipping_point: "",
  });

  const [referenceData, setReferenceData] = useState<{
    customers: RefItem[];
    plants: RefItem[];
    warehouses: RefItem[];
    processTypes: RefItem[];
    companyCodes: RefItem[];
    salesOrgs: RefItem[];
    shippingPoints: RefItem[];
  }>({
    customers: [],
    plants: [],
    warehouses: [],
    processTypes: [],
    companyCodes: [],
    salesOrgs: [],
    shippingPoints: [],
  });

  const payload = useMemo(() => {
    const p: Record<string, string> = {};
    Object.entries(inputData).forEach(([k, v]) => {
      if (v && v !== "none") p[k] = v;
    });
    return p;
  }, [inputData]);

  const payloadText = useMemo(() => JSON.stringify(payload, null, 2), [payload]);

  const fetchReferenceData = useCallback(async () => {
    setErrorBanner(null);
    try {
      const [customers, plants, warehouses, processTypes] = await Promise.all([
        getCustomers(),
        getPlants(),
        getWarehouses(),
        getProcessTypes(),
      ]);

      setReferenceData((prev) => ({
        ...prev,
        customers,
        plants,
        warehouses,
        processTypes,
      }));

      // OPTIONAL endpoints (safe to keep if your API supports them)
      const [companyCodes, salesOrgs, shippingPoints] = await Promise.all([
        getCompanyCodes(),
        getSalesOrgs(),
        getShippingPoints(),
      ]);
      setReferenceData((prev) => ({ ...prev, companyCodes, salesOrgs, shippingPoints }));
    } catch (e: any) {
      setErrorBanner(e?.message || "Failed to load reference data");
    }
  }, []);

  useEffect(() => {
    fetchReferenceData();
  }, [fetchReferenceData]);

  const handleRun = async () => {
    setLoading(true);
    setErrorBanner(null);
    setResult(null);

    try {
      const data = await determineLabels(payload);
      setResult(data);

      if (!data.labels?.length) {
        setErrorBanner("No matching labels found for the selected criteria.");
      }
    } catch (e: any) {
      setErrorBanner(e?.message || "Determination failed");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setInputData({
      customer: "",
      plant: "",
      warehouse: "",
      process_type: "",
      company_code: "",
      sales_organization: "",
      shipping_point: "",
    });
    setResult(null);
    setErrorBanner(null);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(payloadText);
      setCopyDone(true);
      setTimeout(() => setCopyDone(false), 1500);
    } catch {
      setErrorBanner("Copy failed. Your browser may block clipboard access.");
    }
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-3 sm:px-6 py-4 sm:py-6 space-y-4">
      {/* Header */}
      <div>
        <Bar
          className="rounded-2xl border border-black/10 shadow-sm"
          startContent={
            <div className="flex flex-col">
              <Title level="H3">Determination Test</Title>
              {/* <Text>Test label determination rules using different input combinations</Text> */}
            </div>
          }
          endContent={
            <div className="flex items-center gap-2">
              {/* <Button icon="refresh" design="Transparent" onClick={fetchReferenceData} disabled={loading}>
                Reload
              </Button> */}
              <Button icon="decline" design="Transparent" onClick={handleReset} disabled={loading}>
                Reset
              </Button>
              <Button icon="play" design="Emphasized" onClick={handleRun} disabled={loading}>
                Run
              </Button>
            </div>
          }
        />
      </div>

      {/* Error */}
      {errorBanner && (
        <div className="mt-4">
          <MessageStrip
            design="Negative"
            hideCloseButton={false}
            onClose={() => setErrorBanner(null)}
            className="rounded-xl"
          >
            {errorBanner}
          </MessageStrip>
        </div>
      )}

      {/* Content grid */}
      <div className="mt-4 grid grid-cols-1 xl:grid-cols-2 gap-4 min-w-0">
        {/* LEFT: Input panel */}
        <Card
          className="min-w-0 rounded-2xl border border-black/10 shadow-sm overflow-hidden"
          header={<CardHeader titleText="Input Parameters" subtitleText="Select criteria to test label determination" />}
        >
          <div className="p-5 space-y-5 min-w-0">
            {/* Primary */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="min-w-0">
                <Label>Customer</Label>
                <Select
                  className="w-full"
                  value={inputData.customer || "none"}
                  onChange={(e: any) =>
                    setInputData((p) => ({
                      ...p,
                      customer: e.detail.selectedOption?.value === "none" ? "" : e.detail.selectedOption?.value,
                    }))
                  }
                >
                  <Option value="none">Not specified</Option>
                  {referenceData.customers.map((c) => (
                    <Option key={c.id} value={c.id}>
                      {c.name} ({c.id})
                    </Option>
                  ))}
                </Select>
              </div>

              <div className="min-w-0">
                <Label>Plant</Label>
                <Select
                  className="w-full"
                  value={inputData.plant || "none"}
                  onChange={(e: any) =>
                    setInputData((p) => ({
                      ...p,
                      plant: e.detail.selectedOption?.value === "none" ? "" : e.detail.selectedOption?.value,
                    }))
                  }
                >
                  <Option value="none">Not specified</Option>
                  {referenceData.plants.map((pItem) => (
                    <Option key={pItem.id} value={pItem.id}>
                      {pItem.name} ({pItem.id})
                    </Option>
                  ))}
                </Select>
              </div>

              <div className="min-w-0">
                <Label>Warehouse</Label>
                <Select
                  className="w-full"
                  value={inputData.warehouse || "none"}
                  onChange={(e: any) =>
                    setInputData((p) => ({
                      ...p,
                      warehouse: e.detail.selectedOption?.value === "none" ? "" : e.detail.selectedOption?.value,
                    }))
                  }
                >
                  <Option value="none">Not specified</Option>
                  {referenceData.warehouses.map((w) => (
                    <Option key={w.id} value={w.id}>
                      {w.name} ({w.id})
                    </Option>
                  ))}
                </Select>
              </div>

              <div className="min-w-0">
                <Label>Process Type</Label>
                <Select
                  className="w-full"
                  value={inputData.process_type || "none"}
                  onChange={(e: any) =>
                    setInputData((p) => ({
                      ...p,
                      process_type: e.detail.selectedOption?.value === "none" ? "" : e.detail.selectedOption?.value,
                    }))
                  }
                >
                  <Option value="none">Not specified</Option>
                  {referenceData.processTypes.map((pt) => (
                    <Option key={pt.id} value={pt.id}>
                      {pt.name} ({pt.id})
                    </Option>
                  ))}
                </Select>
              </div>
            </div>

            {/* Optional group */}
            <div className="rounded-2xl border border-black/10 bg-black/[0.02] p-4">
              <div className="flex items-center justify-between gap-3 mb-3">
                <Text className="font-semibold">Optional Parameters</Text>
                <Text className="text-xs opacity-70">Leave blank for fallback</Text>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="min-w-0">
                  <Label>Company Code</Label>
                  <Select
                    className="w-full"
                    value={inputData.company_code || "none"}
                    onChange={(e: any) =>
                      setInputData((p) => ({
                        ...p,
                        company_code: e.detail.selectedOption?.value === "none" ? "" : e.detail.selectedOption?.value,
                      }))
                    }
                  >
                    <Option value="none">Not specified</Option>
                    {referenceData.companyCodes.map((cc) => (
                      <Option key={cc.id} value={cc.id}>
                        {cc.name} ({cc.id})
                      </Option>
                    ))}
                  </Select>
                </div>

                <div className="min-w-0">
                  <Label>Sales Org</Label>
                  <Select
                    className="w-full"
                    value={inputData.sales_organization || "none"}
                    onChange={(e: any) =>
                      setInputData((p) => ({
                        ...p,
                        sales_organization:
                          e.detail.selectedOption?.value === "none" ? "" : e.detail.selectedOption?.value,
                      }))
                    }
                  >
                    <Option value="none">Not specified</Option>
                    {referenceData.salesOrgs.map((so) => (
                      <Option key={so.id} value={so.id}>
                        {so.name} ({so.id})
                      </Option>
                    ))}
                  </Select>
                </div>

                <div className="min-w-0 lg:col-span-2">
                  <Label>Shipping Point</Label>
                  <Select
                    className="w-full"
                    value={inputData.shipping_point || "none"}
                    onChange={(e: any) =>
                      setInputData((p) => ({
                        ...p,
                        shipping_point: e.detail.selectedOption?.value === "none" ? "" : e.detail.selectedOption?.value,
                      }))
                    }
                  >
                    <Option value="none">Not specified</Option>
                    {referenceData.shippingPoints.map((sp) => (
                      <Option key={sp.id} value={sp.id}>
                        {sp.name} ({sp.id})
                      </Option>
                    ))}
                  </Select>
                </div>
              </div>
            </div>

            {/* Loading line */}
            {loading && (
              <div className="pt-1 flex items-center gap-2">
                <BusyIndicator active />
                <Text>Running determination…</Text>
              </div>
            )}
          </div>
        </Card>

        {/* RIGHT: Payload + Results */}
        <div className="space-y-4 min-w-0">
          {/* Payload */}
          <Card
            className="min-w-0 rounded-2xl border border-black/10 shadow-sm overflow-hidden"
            header={
              <CardHeader
                titleText="Request Payload"
                subtitleText={copyDone ? "Copied!" : "This is what will be sent to the API"}
                action={
                  <Button icon="copy" design="Transparent" onClick={handleCopy}>
                    Copy
                  </Button>
                }
              />
            }
          >
            <div className="p-5 min-w-0">
              <div className="rounded-2xl border border-black/10 bg-[var(--sapField_Background)]/40 p-4">
                <pre className="text-xs overflow-auto min-w-0 leading-relaxed font-mono">
                  {payloadText}
                </pre>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <Text className="text-xs opacity-70">Tip: blank fields won’t be sent.</Text>
                <Text className="text-xs opacity-70">{Object.keys(payload).length} field(s)</Text>
              </div>
            </div>
          </Card>

          {/* Results */}
          <Card
            className="min-w-0 rounded-2xl border border-black/10 shadow-sm overflow-hidden"
            header={
              <CardHeader
                titleText="Determination Results"
                subtitleText={result ? `${result.match_count} label(s) matched` : "Run determination to see results"}
              />
            }
          >
            <div className="p-5 space-y-3 min-w-0">
              {!result ? (
                <div className="py-12 text-center">
                  <Text className="opacity-80">No results yet.</Text>
                  <div className="mt-1">
                    <Text className="text-xs opacity-60">Pick parameters and click Run.</Text>
                  </div>
                </div>
              ) : result.labels.length === 0 ? (
                <div className="py-12 text-center">
                  <Text className="opacity-80">No matching labels found.</Text>
                  <div className="mt-1">
                    <Text className="text-xs opacity-60">Try relaxing criteria (leave fields blank).</Text>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {result.labels.map((l, idx) => {
                    const badge =
                      l.priority <= 3
                        ? "bg-orange-50 border-orange-200"
                        : l.priority <= 6
                        ? "bg-yellow-50 border-yellow-200"
                        : "bg-green-50 border-green-200";

                    return (
                      <div
                        key={`${l.label_id}-${idx}`}
                        className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm hover:shadow-md transition-shadow min-w-0"
                      >
                        <div className="flex items-start justify-between gap-3 min-w-0">
                          <div className="min-w-0">
                            <div className="font-semibold truncate">{l.label_name}</div>
                            <div className="text-xs opacity-70 font-mono truncate">{l.label_id}</div>
                          </div>

                          <span className={`shrink-0 inline-flex items-center rounded-full px-2.5 py-1 text-xs border ${badge}`}>
                            Priority {l.priority}
                          </span>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-2 text-sm">
                          <span className="rounded-lg bg-black/5 px-2.5 py-1">
                            {l.number_of_labels} label(s)
                          </span>
                          <span className="rounded-lg bg-black/5 px-2.5 py-1">
                            Sequence #{idx + 1}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
