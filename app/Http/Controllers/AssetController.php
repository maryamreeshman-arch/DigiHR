<?php

namespace App\Http\Controllers;

use App\Models\Asset;
use App\Models\AssetCategory;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class AssetController extends Controller
{
    public function index()
    {
        $tenantId = auth()->user()->tenant_id;

        $assets = Asset::with('category')
            ->where('tenant_id', $tenantId)
            ->latest()
            ->get();

        $categories = AssetCategory::where('tenant_id', $tenantId)
            ->orderBy('name')
            ->get(['id', 'name', 'code']);

        return Inertia::render('Assets/Assets/Index', [
            'assets' => $assets,
            'categories' => $categories,
        ]);
    }

    public function store(Request $request)
    {
        $tenantId = auth()->user()->tenant_id;

        $validated = $request->validate([
            'asset_category_id' => [
                'required',
                'exists:asset_categories,id',
            ],
            'asset_no' => [
                'required',
                'string',
                'max:100',
                Rule::unique('assets', 'asset_no')
                    ->where('tenant_id', $tenantId),
            ],
            'name' => ['required', 'string', 'max:255'],
            'serial_no' => ['nullable', 'string', 'max:255'],
            'purchase_date' => ['nullable', 'date'],
            'purchase_cost' => ['nullable', 'numeric', 'min:0'],
            'warranty_expiry' => ['nullable', 'date'],
            'status' => [
                'required',
                Rule::in(['available', 'assigned', 'maintenance', 'retired']),
            ],
        ]);

        $category = AssetCategory::where('tenant_id', $tenantId)
            ->findOrFail($validated['asset_category_id']);

        Asset::create([
            ...$validated,
            'tenant_id' => $tenantId,
        ]);

        return redirect()->back()
            ->with('success', 'Asset created successfully.');
    }

    public function update(Request $request, Asset $asset)
    {
        $tenantId = auth()->user()->tenant_id;

        abort_unless($asset->tenant_id == $tenantId, 403);

        $validated = $request->validate([
            'asset_category_id' => [
                'required',
                Rule::exists('asset_categories', 'id')
                    ->where('tenant_id', $tenantId),
            ],
            'asset_no' => [
                'required',
                'string',
                'max:100',
                Rule::unique('assets', 'asset_no')
                    ->where('tenant_id', $tenantId)
                    ->ignore($asset->id),
            ],
            'name' => ['required', 'string', 'max:255'],
            'serial_no' => ['nullable', 'string', 'max:255'],
            'purchase_date' => ['nullable', 'date'],
            'purchase_cost' => ['nullable', 'numeric', 'min:0'],
            'warranty_expiry' => ['nullable', 'date'],
            'status' => [
                'required',
                Rule::in(['available', 'assigned', 'maintenance', 'retired']),
            ],
        ]);

        $asset->update($validated);

        return redirect()->back()
            ->with('success', 'Asset updated successfully.');
    }

    public function destroy(Asset $asset)
    {
        $tenantId = auth()->user()->tenant_id;

        abort_unless($asset->tenant_id == $tenantId, 403);

        $asset->delete();

        return redirect()->back()
            ->with('success', 'Asset deleted successfully.');
    }
}