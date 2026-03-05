import {
  useLoaderData,
  useSearchParams,
  Form,
  useSubmit,
  useNavigate,
} from "react-router-dom";

type Province = {
  id: number;
  name: string;
};

type Regency = {
  id: number;
  name: string;
  province_id: number;
};

type District = {
  id: number;
  name: string;
  regency_id: number;
};

type LoaderData = {
  provinces: Province[];
  regencies: Regency[];
  districts: District[];
};

// eslint-disable-next-line react-refresh/only-export-components
export async function loader(): Promise<LoaderData> {
  const res = await fetch("/data/indonesia_regions.json");
  return res.json();
}

export default function FilterPage() {
  const { provinces, regencies, districts } = useLoaderData() as LoaderData;

  const [searchParams] = useSearchParams();
  const submit = useSubmit();

  const provinceId = Number(searchParams.get("province")) || "";
  const regencyId = Number(searchParams.get("regency")) || "";
  const districtId = Number(searchParams.get("district")) || "";

  const filteredRegencies = regencies.filter(
    (r) => r.province_id === Number(provinceId),
  );

  const filteredDistricts = districts.filter(
    (d) => d.regency_id === Number(regencyId),
  );

  const province = provinces.find((p) => p.id === Number(provinceId));
  const regency = regencies.find((r) => r.id === Number(regencyId));
  const district = districts.find((d) => d.id === Number(districtId));

  function handleChange(e: React.ChangeEvent<HTMLFormElement>) {
    const formData = new FormData(e.currentTarget);

    const newProvince = formData.get("province");
    const newRegency = formData.get("regency");
    const newDistrict = formData.get("district");

    const params = new URLSearchParams();

    if (newProvince) params.set("province", String(newProvince));
    if (newRegency) params.set("regency", String(newRegency));
    if (newDistrict) params.set("district", String(newDistrict));

    submit(params);
  }

  const navigate = useNavigate();

  function handleReset() {
    navigate("/", { replace: true });
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-72 border-r bg-white p-6">
        <h2 className="font-semibold mb-6">Frontend Assessment</h2>

        <Form method="get" onChange={handleChange} className="space-y-4">
          {/* Province */}
          <div>
            <label className="text-sm text-gray-500">PROVINSI</label>
            <select
              name="province"
              className="mt-1 w-full border rounded p-2"
              defaultValue={provinceId}
            >
              <option value="">Pilih Provinsi</option>
              {provinces.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          {/* Regency */}
          <div>
            <label className="text-sm text-gray-500">KOTA / KABUPATEN</label>
            <select
              name="regency"
              className="mt-1 w-full border rounded p-2"
              defaultValue={regencyId}
              disabled={!provinceId}
            >
              <option value="">Pilih Kota/Kabupaten</option>
              {filteredRegencies.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>

          {/* District */}
          <div>
            <label className="text-sm text-gray-500">KECAMATAN</label>
            <select
              name="district"
              className="mt-1 w-full border rounded p-2"
              defaultValue={districtId}
              disabled={!regencyId}
            >
              <option value="">Pilih Kecamatan</option>
              {filteredDistricts.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="w-full border border-blue-500 text-blue-500 rounded py-2 hover:bg-blue-50 hover:cursor-pointer"
          >
            Reset
          </button>
        </Form>
      </aside>

      {/* Main */}
      <main className="flex-1 p-10">
        {/* Breadcrumb */}
        <div className="breadcrumb text-sm text-gray-500 mb-12">
          <span>Indonesia</span>
          {province?.name && <span> &gt; {province.name}</span>}
          {regency?.name && (
            <>
              &gt; &gt; <span>{regency.name}</span>
            </>
          )}
          {district?.name && (
            <>
              {" "}
              &gt; <span>{district.name}</span>
            </>
          )}
        </div>

        <div className="text-center space-y-10">
          {province && (
            <div>
              <p className="text-xs text-gray-400 tracking-widest">PROVINSI</p>
              <h1 className="text-4xl font-bold">{province.name}</h1>
            </div>
          )}

          {regency && (
            <div>
              <p className="text-xs text-gray-400 tracking-widest">
                KOTA / KABUPATEN
              </p>
              <h2 className="text-3xl font-semibold">{regency.name}</h2>
            </div>
          )}

          {district && (
            <div>
              <p className="text-xs text-gray-400 tracking-widest">KECAMATAN</p>
              <h3 className="text-2xl font-medium">{district.name}</h3>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
