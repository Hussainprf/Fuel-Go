package com.fuelgo.controller;

import org.springframework.web.bind.annotation.*;
import com.fuelgo.model.FuelRequest;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class FuelController {

    // In-memory list to simulate orders
    private final List<FuelRequest> orders = new ArrayList<>();

    @PostMapping("/request-fuel")
    public FuelRequest requestFuel(@RequestBody FuelRequest req) {
        // Basic validation
        if (req.getVehicle() == null || req.getVehicle().isEmpty()) {
            throw new IllegalArgumentException("vehicle required");
        }
        // attach an id
        req.setId(orders.size() + 1);
        orders.add(req);
        // In a real app you'd geocode, find bunk, dispatch etc.
        return req;
    }

    @GetMapping("/orders")
    public List<FuelRequest> getOrders() {
        return orders;
    }
}
